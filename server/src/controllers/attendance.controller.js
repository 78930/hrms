import User from "../models/User.js";
import Employee from "../models/Employee.js";
import Attendance from "../models/Attendance.js";

const startOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const getEmployeeForUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) return null;
  return Employee.findOne({ user: user._id });
};

export const checkIn = async (req, res) => {
  try {
    const employee = await getEmployeeForUser(req.user.userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const today = startOfDay();
    const now = new Date();

    let attendance = await Attendance.findOne({ employee: employee._id, date: today });

    if (attendance?.checkIn) {
      return res.status(400).json({ message: "Already checked in today" });
    }

    if (attendance) {
      attendance.checkIn = now;
      attendance.status = "PRESENT";
      await attendance.save();
    } else {
      attendance = await Attendance.create({
        employee: employee._id,
        date: today,
        checkIn: now,
        status: "PRESENT"
      });
    }

    res.json({
      message: "Checked in successfully",
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkOut = async (req, res) => {
  try {
    const employee = await getEmployeeForUser(req.user.userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const today = startOfDay();
    const now = new Date();

    const attendance = await Attendance.findOne({ employee: employee._id, date: today });

    if (!attendance || !attendance.checkIn) {
      return res.status(400).json({ message: "Check-in not found for today" });
    }

    if (attendance.checkOut) {
      return res.status(400).json({ message: "Already checked out today" });
    }

    const workHours =
      (new Date(now).getTime() - new Date(attendance.checkIn).getTime()) /
      (1000 * 60 * 60);

    attendance.checkOut = now;
    attendance.workHours = Number(workHours.toFixed(2));
    await attendance.save();

    res.json({
      message: "Checked out successfully",
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const myAttendance = async (req, res) => {
  try {
    const employee = await getEmployeeForUser(req.user.userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const records = await Attendance.find({ employee: employee._id }).sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const attendanceSummary = async (req, res) => {
  try {
    const today = startOfDay();

    const [attendanceToday, totalAttendance] = await Promise.all([
      Attendance.countDocuments({ date: today, checkIn: { $ne: null } }),
      Attendance.countDocuments()
    ]);

    res.json({ attendanceToday, totalAttendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
