import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie
} from "recharts";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";
import StatCard from "../../components/StatCard";

export default function DashboardPage() {
  const [summary, setSummary] = useState({
    totalEmployees: 0,
    totalBranches: 0,
    leavePending: 0,
    payrollProcessed: 0,
    attendanceToday: 0
  });
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [summaryRes, employeesRes, leavesRes] = await Promise.all([
          api.get("/dashboard/summary"),
          api.get("/employees"),
          api.get("/leaves")
        ]);

        setSummary(summaryRes.data);
        setEmployees(employeesRes.data);
        setLeaves(leavesRes.data);
      } catch (error) {
        console.error(error);
      }
    };

    load();
  }, []);

  const departmentData = useMemo(() => {
    const map = {};
    employees.forEach((emp) => {
      const key = emp.department || "Unassigned";
      map[key] = (map[key] || 0) + 1;
    });
    return Object.keys(map).map((key) => ({
      name: key,
      total: map[key]
    }));
  }, [employees]);

  const leaveStatusData = useMemo(() => {
    const map = { PENDING: 0, APPROVED: 0, REJECTED: 0 };
    leaves.forEach((leave) => {
      map[leave.status] = (map[leave.status] || 0) + 1;
    });
    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key]
    }));
  }, [leaves]);

  return (
    <AdminLayout title="Dashboard">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Employees" value={summary.totalEmployees} />
        <StatCard title="Total Branches" value={summary.totalBranches} />
        <StatCard title="Leave Pending" value={summary.leavePending} />
        <StatCard title="Payroll Processed" value={summary.payrollProcessed} />
        <StatCard title="Attendance Today" value={summary.attendanceToday} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-slate-800">
            Employees by Department
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-slate-800">
            Leave Status
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={leaveStatusData} dataKey="value" nameKey="name" outerRadius={110} label />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
