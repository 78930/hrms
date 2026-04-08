import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function AttendancePage() {
  const [summary, setSummary] = useState({
    attendanceToday: 0,
    totalAttendance: 0
  });

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get("/attendance/summary");
        setSummary(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <AdminLayout title="Attendance">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-slate-500">Attendance Today</p>
          <h3 className="mt-2 text-4xl font-bold">{summary.attendanceToday}</h3>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-slate-500">Total Attendance Records</p>
          <h3 className="mt-2 text-4xl font-bold">{summary.totalAttendance}</h3>
        </div>
      </div>
    </AdminLayout>
  );
}
