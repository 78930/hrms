import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function PayrollPage() {
  const [runs, setRuns] = useState([]);
  const [selectedRun, setSelectedRun] = useState(null);
  const [form, setForm] = useState({
    month: "",
    year: ""
  });

  const fetchRuns = async () => {
    try {
      const res = await api.get("/payroll/runs");
      setRuns(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRuns();
  }, []);

  const handleRunPayroll = async (e) => {
    e.preventDefault();

    try {
      await api.post("/payroll/run", {
        month: Number(form.month),
        year: Number(form.year)
      });

      setForm({ month: "", year: "" });
      fetchRuns();
    } catch (err) {
      alert(err.response?.data?.message || "Payroll run failed");
    }
  };

  return (
    <AdminLayout title="Payroll">
      <form onSubmit={handleRunPayroll} className="mb-6 rounded-2xl border bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            type="number"
            placeholder="Month"
            value={form.month}
            onChange={(e) => setForm({ ...form, month: e.target.value })}
            className="rounded-xl border px-4 py-3"
          />
          <input
            type="number"
            placeholder="Year"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            className="rounded-xl border px-4 py-3"
          />
          <button className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700">
            Run Payroll
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {runs.map((run) => (
          <div key={run.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold">
                  Month: {run.month} / {run.year}
                </h3>
                <p className="text-slate-600">Status: {run.status}</p>
                <p className="text-slate-600">Total Amount: ₹ {run.totalAmount}</p>
                <p className="text-slate-600">Employees: {run.items?.length || 0}</p>
              </div>

              <button
                onClick={() => setSelectedRun(run)}
                className="rounded-xl bg-slate-800 px-4 py-2 text-white"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedRun && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[80vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-bold">
                Payroll Details: {selectedRun.month}/{selectedRun.year}
              </h3>
              <button
                onClick={() => setSelectedRun(null)}
                className="rounded-xl bg-red-600 px-4 py-2 text-white"
              >
                Close
              </button>
            </div>

            <table className="w-full">
              <thead className="bg-slate-50">
                <tr className="text-left">
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Basic</th>
                  <th className="px-4 py-3">Deductions</th>
                  <th className="px-4 py-3">Net</th>
                </tr>
              </thead>
              <tbody>
                {selectedRun.items?.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="px-4 py-3">{item.employee?.fullName}</td>
                    <td className="px-4 py-3">₹ {item.basicSalary}</td>
                    <td className="px-4 py-3">₹ {item.deductions}</td>
                    <td className="px-4 py-3">₹ {item.netSalary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
