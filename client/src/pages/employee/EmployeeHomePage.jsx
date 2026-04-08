import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import EmployeeLayout from "../../layouts/EmployeeLayout";

export default function EmployeeHomePage() {
  const [attendance, setAttendance] = useState([]);

  const fetchAttendance = async () => {
    try {
      const res = await api.get("/attendance/me");
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleCheckIn = async () => {
    try {
      await api.post("/attendance/check-in");
      toast.success("Checked in successfully");
      fetchAttendance();
    } catch (err) {
      toast.error(err.response?.data?.message || "Check-in failed");
    }
  };

  const handleCheckOut = async () => {
    try {
      await api.post("/attendance/check-out");
      toast.success("Checked out successfully");
      fetchAttendance();
    } catch (err) {
      toast.error(err.response?.data?.message || "Check-out failed");
    }
  };

  return (
    <EmployeeLayout title="Employee Home">
      <div className="mb-6 flex gap-3">
        <button
          onClick={handleCheckIn}
          className="rounded-xl bg-green-600 px-4 py-3 text-white hover:bg-green-700"
        >
          Check In
        </button>
        <button
          onClick={handleCheckOut}
          className="rounded-xl bg-orange-500 px-4 py-3 text-white hover:bg-orange-600"
        >
          Check Out
        </button>
      </div>

      <div className="rounded-2xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-semibold">My Attendance</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-left text-slate-600">
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Check In</th>
                <th className="px-4 py-4">Check Out</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Hours</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="px-4 py-4">
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4">
                    {item.checkIn ? new Date(item.checkIn).toLocaleTimeString() : "-"}
                  </td>
                  <td className="px-4 py-4">
                    {item.checkOut ? new Date(item.checkOut).toLocaleTimeString() : "-"}
                  </td>
                  <td className="px-4 py-4">{item.status}</td>
                  <td className="px-4 py-4">{item.workHours || 0}</td>
                </tr>
              ))}

              {attendance.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-slate-500">
                    No attendance records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </EmployeeLayout>
  );
}
