import LeaveType from "../models/LeaveType.js";

export const seedDefaults = async () => {
  const count = await LeaveType.countDocuments();
  if (count === 0) {
    await LeaveType.insertMany([
      { name: "Casual Leave", totalPerYear: 12 },
      { name: "Sick Leave", totalPerYear: 12 },
      { name: "Paid Leave", totalPerYear: 12 }
    ]);
    console.log("✓ Default leave types seeded");
  }
};
