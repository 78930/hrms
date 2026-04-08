import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function BranchesPage() {
  const [branches, setBranches] = useState([]);
  const [form, setForm] = useState({
    name: "",
    location: ""
  });

  const load = async () => {
    try {
      const res = await api.get("/branches");
      setBranches(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/branches", form);
      toast.success("Branch created successfully");
      setForm({ name: "", location: "" });
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create branch");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/branches/${id}`);
      toast.success("Branch deleted successfully");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete branch");
    }
  };

  return (
    <AdminLayout title="Branches">
      <form onSubmit={handleSubmit} className="mb-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            placeholder="Branch name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-xl border px-4 py-3"
          />
          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="rounded-xl border px-4 py-3"
          />
          <button className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white">
            Add Branch
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {branches.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">
            <div>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-slate-500">{item.location || "-"}</p>
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              className="rounded-xl bg-red-600 px-4 py-2 text-white"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
