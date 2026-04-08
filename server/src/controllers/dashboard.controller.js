import Attendance from "../models/Attendance.js";
import Branch from "../models/Branch.js";
import Employee from "../models/Employee.js";
import LeaveRequest from "../models/LeaveRequest.js";
import PayrollRun from "../models/PayrollRun.js";

const startOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const getDashboardSummary = async (req, res) => {
  try {
    const today = startOfDay();

    const [totalEmployees, totalBranches, leavePending, payrollProcessed, attendanceToday] =
      await Promise.all([
        Employee.countDocuments(),
        Branch.countDocuments(),
        LeaveRequest.countDocuments({ status: "PENDING" }),
        PayrollRun.countDocuments({ status: "PROCESSED" }),
        Attendance.countDocuments({ date: today, checkIn: { $ne: null } })
      ]);

    res.json({
      totalEmployees,
      totalBranches,
      leavePending,
      payrollProcessed,
      attendanceToday
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
