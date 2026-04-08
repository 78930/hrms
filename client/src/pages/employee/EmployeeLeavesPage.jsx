import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import EmployeeLayout from "../../layouts/EmployeeLayout";

export default function EmployeeLeavesPage() {
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [myLeaves, setMyLeaves] = useState([]);
  const [form, setForm] = useState({
    leaveTypeId: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });

  const loadData = async () => {
    try {
      const [typesRes, leavesRes] = await Promise.all([
        api.get("/leaves/types"),
        api.get("/leaves/mine")
      ]);

      setLeaveTypes(typesRes.data);
      setMyLeaves(leavesRes.data);

      if (typesRes.data.length && !form.leaveTypeId) {
        setForm((prev) => ({
          ...prev,
          leaveTypeId: typesRes.data[0].id
        }));
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/leaves", form);
      toast.success("Leave applied successfully");
      setForm((prev) => ({
        ...prev,
        fromDate: "",
        toDate: "",
        reason: ""
      }));
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to apply leave");
    }
  };

  return (
    <EmployeeLayout title="Apply Leave">
      <form
        onSubmit={handleSubmit}
        className="mb-6 rounded-2xl border bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <select
            name="leaveTypeId"
            value={form.leaveTypeId}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3"
            required
          >
            {leaveTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="fromDate"
            value={form.fromDate}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3"
            required
          />

          <input
            type="date"
            name="toDate"
            value={form.toDate}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3"
            required
          />

          <input
            name="reason"
            placeholder="Reason"
            value={form.reason}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3"
          />
        </div>

        <button className="mt-6 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          Apply Leave
        </button>
      </form>

      <div className="space-y-4">
        {myLeaves.map((leave) => (
          <div key={leave.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  {leave.leaveType?.name}
                </h3>
                <p className="text-slate-500">
                  {new Date(leave.fromDate).toLocaleDateString()} -{" "}
                  {new Date(leave.toDate).toLocaleDateString()}
                </p>
                <p className="mt-1 text-slate-700">{leave.reason || "No reason"}</p>
              </div>

              <span
                className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                  leave.status === "APPROVED"
                    ? "bg-green-100 text-green-700"
                    : leave.status === "REJECTED"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {leave.status}
              </span>
            </div>
          </div>
        ))}

        {myLeaves.length === 0 && (
          <div className="rounded-2xl border bg-white p-6 text-slate-500">
            No leave requests yet.
          </div>
        )}
      </div>
    </EmployeeLayout>
  );
}
