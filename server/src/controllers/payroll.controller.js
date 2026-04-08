import Employee from "../models/Employee.js";
import PayrollRun from "../models/PayrollRun.js";
import Payslip from "../models/Payslip.js";

export const runPayroll = async (req, res) => {
  try {
    const { month, year } = req.body;

    if (!month || !year) {
      return res.status(400).json({ message: "month and year are required" });
    }

    const existingRun = await PayrollRun.findOne({ month: Number(month), year: Number(year) });
    if (existingRun) {
      return res.status(400).json({ message: "Payroll already processed for this month and year" });
    }

    const employees = await Employee.find();

    let totalAmount = 0;
    const items = [];

    for (const employee of employees) {
      const basicSalary = Number(employee.salary || 0);
      const deductions = 0;
      const netSalary = basicSalary - deductions;

      totalAmount += netSalary;

      items.push({
        employee: employee._id,
        basicSalary,
        deductions,
        netSalary
      });
    }

    const payrollRun = await PayrollRun.create({
      month: Number(month),
      year: Number(year),
      status: "PROCESSED",
      totalAmount,
      items
    });

    if (items.length) {
      await Payslip.insertMany(
        items.map((item) => ({
          employee: item.employee,
          month: Number(month),
          year: Number(year),
          grossSalary: item.basicSalary,
          deductions: item.deductions,
          netSalary: item.netSalary
        }))
      );
    }

    const populated = await PayrollRun.findById(payrollRun._id).populate("items.employee");

    res.status(201).json({
      message: "Payroll processed successfully",
      payrollRun: populated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPayrollRuns = async (req, res) => {
  try {
    const runs = await PayrollRun.find()
      .populate("items.employee")
      .sort({ createdAt: -1 });

    res.json(runs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPayrollSummary = async (req, res) => {
  try {
    const [payrollProcessed, payslipsCount] = await Promise.all([
      PayrollRun.countDocuments({ status: "PROCESSED" }),
      Payslip.countDocuments()
    ]);

    res.json({
      payrollProcessed,
      payslipsCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
