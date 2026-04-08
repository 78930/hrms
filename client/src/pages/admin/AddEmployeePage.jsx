import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddEmployeePage() {
  const navigate = useNavigate();

  const [branches, setBranches] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "EMPLOYEE",
    fullName: "",
    employeeCode: "",
    joiningDate: "",
    phone: "",
    designation: "",
    department: "",
    salary: "",
    branchId: ""
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [branchesRes, departmentsRes] = await Promise.all([
          api.get("/branches"),
          api.get("/departments")
        ]);

        setBranches(branchesRes.data);
        setDepartments(departmentsRes.data);
      } catch (error) {
        console.error(error);
      }
    };

    load();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/auth/register", {
        ...form,
        salary: Number(form.salary || 0)
      });

      toast.success("Employee created successfully");
      navigate("/admin/employees");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create employee");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout title="Add Employee">
      <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} className="rounded-xl border px-4 py-3" required />
          <input name="employeeCode" placeholder="Employee code" value={form.employeeCode} onChange={handleChange} className="rounded-xl border px-4 py-3" required />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="rounded-xl border px-4 py-3" required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="rounded-xl border px-4 py-3" required />
          <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} className="rounded-xl border px-4 py-3" required />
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
          <select name="branchId" value={form.branchId} onChange={handleChange} className="rounded-xl border px-4 py-3">
            <option value="">Select branch</option>
            {branches.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {submitting ? "Creating..." : "Create Employee"}
        </button>
      </form>
    </AdminLayout>
  );
}
