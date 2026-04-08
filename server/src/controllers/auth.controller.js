import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Employee from "../models/Employee.js";

const signToken = (user) =>
  jwt.sign(
    { userId: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

const normalizeEmployee = (employee) => {
  if (!employee) return null;
  const plain = employee.toObject ? employee.toObject() : employee;
  return {
    ...plain,
    id: plain.id || plain._id?.toString?.(),
    branchId: plain.branch?._id?.toString?.() || plain.branch?.toString?.() || null
  };
};

const buildUserResponse = async (userDoc) => {
  const employee = await Employee.findOne({ user: userDoc._id }).populate("branch");
  return {
    _id: userDoc._id,
    id: userDoc._id.toString(),
    email: userDoc.email,
    role: userDoc.role,
    createdAt: userDoc.createdAt,
    updatedAt: userDoc.updatedAt,
    employee: normalizeEmployee(employee)
  };
};

export const register = async (req, res) => {
  try {
    const {
      email,
      password,
      role = "EMPLOYEE",
      fullName,
      employeeCode,
      joiningDate,
      phone,
      designation,
      department,
      salary,
      branchId
    } = req.body;

    if (!email || !password || !fullName || !employeeCode || !joiningDate) {
      return res.status(400).json({
        message: "email, password, fullName, employeeCode, joiningDate are required"
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const existingEmployeeCode = await Employee.findOne({ employeeCode });
    if (existingEmployeeCode) {
      return res.status(400).json({ message: "Employee code already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      role
    });

    await Employee.create({
      user: user._id,
      employeeCode,
      fullName,
      phone: phone || null,
      designation: designation || null,
      department: department || null,
      salary: Number(salary || 0),
      joiningDate: new Date(joiningDate),
      branch: branchId || null
    });

    const token = signToken(user);
    const responseUser = await buildUserResponse(user);

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: responseUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken(user);
    const responseUser = await buildUserResponse(user);

    res.json({
      message: "Login successful",
      token,
      user: responseUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const responseUser = await buildUserResponse(user);
    res.json(responseUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
