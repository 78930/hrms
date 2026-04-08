import Employee from "../models/Employee.js";
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";
import LeaveRequest from "../models/LeaveRequest.js";
import Payslip from "../models/Payslip.js";

const normalizeEmployee = (emp) => {
  const plain = emp.toObject ? emp.toObject() : emp;
  return {
    ...plain,
    id: plain.id || plain._id?.toString?.(),
    branchId: plain.branch?._id?.toString?.() || plain.branch?.toString?.() || null
  };
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate("user", "email role")
      .populate("branch")
      .sort({ createdAt: -1 });

    res.json(employees.map(normalizeEmployee));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .populate("user", "email role")
      .populate("branch");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const [attendances, leaveRequests, payslips] = await Promise.all([
      Attendance.find({ employee: employee._id }).sort({ date: -1 }),
      LeaveRequest.find({ employee: employee._id }).populate("leaveType").sort({ createdAt: -1 }),
      Payslip.find({ employee: employee._id }).sort({ year: -1, month: -1 })
    ]);

    res.json({
      ...normalizeEmployee(employee),
      attendances,
      leaveRequests,
      payslips
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { fullName, phone, designation, department, salary, joiningDate, branchId } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        ...(fullName !== undefined && { fullName }),
        ...(phone !== undefined && { phone }),
        ...(designation !== undefined && { designation }),
        ...(department !== undefined && { department }),
        ...(salary !== undefined && { salary: Number(salary) }),
        ...(joiningDate !== undefined && { joiningDate: new Date(joiningDate) }),
        ...(branchId !== undefined && { branch: branchId || null })
      },
      { new: true }
    )
      .populate("user", "email role")
      .populate("branch");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({
      message: "Employee updated successfully",
      employee: normalizeEmployee(employee)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    await Promise.all([
      Attendance.deleteMany({ employee: employee._id }),
      LeaveRequest.deleteMany({ employee: employee._id }),
      Payslip.deleteMany({ employee: employee._id }),
      Employee.findByIdAndDelete(employee._id),
      User.findByIdAndDelete(employee.user)
    ]);

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
