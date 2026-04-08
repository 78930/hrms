import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [branches, setBranches] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    designation: "",
    department: "",
    salary: "",
    joiningDate: "",
    branchId: ""
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [employeeRes, branchesRes, departmentsRes] = await Promise.all([
          api.get(`/employees/${id}`),
          api.get("/branches"),
          api.get("/departments")
        ]);

        const emp = employeeRes.data;

        setForm({
          fullName: emp.fullName || "",
          phone: emp.phone || "",
          designation: emp.designation || "",
          department: emp.department || "",
          salary: emp.salary || "",
          joiningDate: emp.joiningDate ? emp.joiningDate.slice(0, 10) : "",
          branchId: emp.branchId || ""
        });

        setBranches(branchesRes.data);
        setDepartments(departmentsRes.data);
      } catch (error) {
        toast.error("Failed to load employee");
      }
    };

    load();
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/employees/${id}`, {
        ...form,
        salary: Number(form.salary || 0)
      });

      toast.success("Employee updated successfully");
      navigate("/admin/employees");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <AdminLayout title="Edit Employee">
      <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} className="rounded-xl border px-4 py-3" />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="rounded-xl border px-4 py-3" />
          <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} className="rounded-xl border px-4 py-3" />

          <select name="department" value={form.department} onChange={handleChange} className="rounded-xl border px-4 py-3">
            <option value="">Select department</option>
            {departments.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <input type="number" name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} className="rounded-xl border px-4 py-3" />
          <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} className="rounded-xl border px-4 py-3" />

          <select name="branchId" value={form.branchId} onChange={handleChange} className="rounded-xl border px-4 py-3">
            <option value="">Select branch</option>
            {branches.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <button className="mt-6 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          Update Employee
        </button>
      </form>
    </AdminLayout>
  );
}
