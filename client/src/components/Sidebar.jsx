import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Dashboard", path: "/admin/dashboard" },
  { label: "Employees", path: "/admin/employees" },
  { label: "Add Employee", path: "/admin/employees/new" },
  { label: "Branches", path: "/admin/branches" },
  { label: "Departments", path: "/admin/departments" },
  { label: "Attendance", path: "/admin/attendance" },
  { label: "Leaves", path: "/admin/leaves" },
  { label: "Payroll", path: "/admin/payroll" }
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-5 text-white">
      <h1 className="mb-8 text-2xl font-bold">EZOHR Clone</h1>

      <div className="mb-8 rounded-2xl bg-slate-800 p-4">
        <p className="font-semibold">{user?.employee?.fullName || "User"}</p>
        <p className="text-sm text-slate-300">{user?.role}</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`block rounded-2xl px-4 py-3 transition ${
                active ? "bg-blue-600" : "bg-slate-800 hover:bg-slate-700"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-8 w-full rounded-2xl bg-red-600 px-4 py-3 font-medium hover:bg-red-700"
      >
        Logout
      </button>
    </aside>
  );
}
