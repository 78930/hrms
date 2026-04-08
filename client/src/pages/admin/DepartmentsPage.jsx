import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");

  const load = async () => {
    try {
      const res = await api.get("/departments");
      setDepartments(res.data);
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
      await api.post("/departments", { name });
      toast.success("Department created successfully");
      setName("");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create department");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/departments/${id}`);
      toast.success("Department deleted successfully");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete department");
    }
  };

  return (
    <AdminLayout title="Departments">
      <form onSubmit={handleSubmit} className="mb-6 rounded-2xl border bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            placeholder="Department name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border px-4 py-3"
          />
          <button className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white">
            Add Department
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {departments.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{item.name}</h3>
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
