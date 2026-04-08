import PDFDocument from "pdfkit";
import Employee from "../models/Employee.js";
import Payslip from "../models/Payslip.js";

export const getMyPayslips = async (req, res) => {
  try {
    const employee = await Employee.findOne({ user: req.user.userId });
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const payslips = await Payslip.find({ employee: employee._id }).sort({ year: -1, month: -1 });
    res.json(payslips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeePayslips = async (req, res) => {
  try {
    const payslips = await Payslip.find({ employee: req.params.employeeId }).sort({
      year: -1,
      month: -1
    });

    res.json(payslips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const downloadPayslipPdf = async (req, res) => {
  try {
    const payslip = await Payslip.findById(req.params.id).populate({
      path: "employee",
      populate: { path: "user branch" }
    });

    if (!payslip) {
      return res.status(404).json({ message: "Payslip not found" });
    }

    const isOwner =
      req.user.role === "EMPLOYEE" &&
      payslip.employee?.user?._id?.toString() === req.user.userId;

    const isAdmin = ["SUPER_ADMIN", "HR_ADMIN", "MANAGER"].includes(req.user.role);

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=payslip-${payslip.month}-${payslip.year}.pdf`
    );

    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res);

    doc.fontSize(20).text("Payslip", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Employee: ${payslip.employee.fullName}`);
    doc.text(`Email: ${payslip.employee.user.email}`);
    doc.text(`Designation: ${payslip.employee.designation || "-"}`);
    doc.text(`Department: ${payslip.employee.department || "-"}`);
    doc.text(`Branch: ${payslip.employee.branch?.name || "-"}`);
    doc.moveDown();

    doc.text(`Month: ${payslip.month}`);
    doc.text(`Year: ${payslip.year}`);
    doc.moveDown();

    doc.text(`Gross Salary: ₹ ${payslip.grossSalary}`);
    doc.text(`Deductions: ₹ ${payslip.deductions}`);
    doc.text(`Net Salary: ₹ ${payslip.netSalary}`);
    doc.moveDown(2);

    doc.text("This is a system generated payslip.", { align: "center" });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
