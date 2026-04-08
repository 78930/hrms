import Employee from "../models/Employee.js";
import LeaveRequest from "../models/LeaveRequest.js";
import LeaveType from "../models/LeaveType.js";

const getEmployeeForUser = async (userId) => Employee.findOne({ user: userId });

export const getLeaveTypes = async (req, res) => {
  try {
    const leaveTypes = await LeaveType.find().sort({ name: 1 });
    res.json(leaveTypes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyLeaves = async (req, res) => {
  try {
    const employee = await getEmployeeForUser(req.user.userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const leaves = await LeaveRequest.find({ employee: employee._id })
      .populate("leaveType")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const applyLeave = async (req, res) => {
  try {
    const { leaveTypeId, fromDate, toDate, reason } = req.body;

    const employee = await getEmployeeForUser(req.user.userId);
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const leave = await LeaveRequest.create({
      employee: employee._id,
      leaveType: leaveTypeId,
      fromDate: new Date(fromDate),
      toDate: new Date(toDate),
      reason: reason || null
    });

    const populated = await LeaveRequest.findById(leave._id).populate("leaveType");

    res.status(201).json({
      message: "Leave applied successfully",
      leave: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find()
      .populate({
        path: "employee",
        populate: { path: "user", select: "email role" }
      })
      .populate("leaveType")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const approveLeave = async (req, res) => {
  try {
    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      { status: "APPROVED", approvedBy: req.user.userId },
      { new: true }
    )
      .populate("employee")
      .populate("leaveType");

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({
      message: "Leave approved successfully",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rejectLeave = async (req, res) => {
  try {
    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      { status: "REJECTED", approvedBy: req.user.userId },
      { new: true }
    )
      .populate("employee")
      .populate("leaveType");

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({
      message: "Leave rejected successfully",
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
