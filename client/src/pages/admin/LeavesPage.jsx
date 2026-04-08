import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function LeavesPage() {
  const [leaves, setLeaves] = useState([]);
  const [status, setStatus] = useState("ALL");
  const [search, setSearch] = useState("");

  const fetchLeaves = async () => {
    try {
      const res = await api.get("/leaves");
      setLeaves(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filteredLeaves = useMemo(() => {
    return leaves.filter((leave) => {
      const statusOk = status === "ALL" ? true : leave.status === status;
      const name = leave.employee?.fullName?.toLowerCase() || "";
      const searchOk = name.includes(search.toLowerCase());
      return statusOk && searchOk;
    });
  }, [leaves, status, search]);

  const handleApprove = async (id) => {
    try {
      await api.patch(`/leaves/${id}/approve`);
      fetchLeaves();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await api.patch(`/leaves/${id}/reject`);
      fetchLeaves();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout title="Leave Requests">
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <input
          type="text"
          placeholder="Search employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-2xl border bg-white px-4 py-3"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-2xl border bg-white px-4 py-3"
        >
          <option value="ALL">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredLeaves.map((leave) => (
          <div key={leave.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold">{leave.employee?.fullName}</h3>
                <p className="text-slate-600">
                  {leave.leaveType?.name} | {leave.status}
                </p>
                <p className="text-slate-500">
                  {new Date(leave.fromDate).toLocaleDateString()} -{" "}
                  {new Date(leave.toDate).toLocaleDateString()}
                </p>
                <p className="mt-2 text-slate-700">{leave.reason || "No reason"}</p>
              </div>

              {leave.status === "PENDING" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(leave.id)}
                    className="rounded-xl bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(leave.id)}
                    className="rounded-xl bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredLeaves.length === 0 && (
          <div className="rounded-2xl border bg-white p-6 text-slate-500">
            No leave requests found
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
