import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this employee?");
    if (!ok) return;

    try {
      await api.delete(`/employees/${id}`);
      toast.success("Employee deleted successfully");
      fetchEmployees();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete employee");
    }
  };

  return (
    <AdminLayout title="Employees">
      <div className="mb-5 flex justify-end">
        <Link
          to="/admin/employees/new"
          className="rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Add Employee
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-4">Code</th>
              <th className="px-4 py-4">Name</th>
              <th className="px-4 py-4">Email</th>
              <th className="px-4 py-4">Department</th>
              <th className="px-4 py-4">Designation</th>
              <th className="px-4 py-4">Salary</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="px-4 py-4">{emp.employeeCode}</td>
                <td className="px-4 py-4">{emp.fullName}</td>
                <td className="px-4 py-4">{emp.user?.email}</td>
                <td className="px-4 py-4">{emp.department || "-"}</td>
                <td className="px-4 py-4">{emp.designation || "-"}</td>
                <td className="px-4 py-4">₹ {emp.salary}</td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <Link
                      to={`/admin/employees/${emp.id}/edit`}
                      className="rounded-xl bg-slate-800 px-3 py-2 text-sm text-white"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="rounded-xl bg-red-600 px-3 py-2 text-sm text-white"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td colSpan="7" className="px-4 py-8 text-center text-slate-500">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
