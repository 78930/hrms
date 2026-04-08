import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/admin/DashboardPage";
import EmployeesPage from "./pages/admin/EmployeesPage";
import AddEmployeePage from "./pages/admin/AddEmployeePage";
import EditEmployeePage from "./pages/admin/EditEmployeePage";
import BranchesPage from "./pages/admin/BranchesPage";
import DepartmentsPage from "./pages/admin/DepartmentsPage";
import AttendancePage from "./pages/admin/AttendancePage";
import LeavesPage from "./pages/admin/LeavesPage";
import PayrollPage from "./pages/admin/PayrollPage";
import EmployeeHomePage from "./pages/employee/EmployeeHomePage";
import EmployeeLeavesPage from "./pages/employee/EmployeeLeavesPage";
import EmployeePayslipsPage from "./pages/employee/EmployeePayslipsPage";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route path="/admin/dashboard" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN", "MANAGER"]}><DashboardPage /></ProtectedRoute>} />
      <Route path="/admin/employees" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN", "MANAGER"]}><EmployeesPage /></ProtectedRoute>} />
      <Route path="/admin/employees/new" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN"]}><AddEmployeePage /></ProtectedRoute>} />
      <Route path="/admin/employees/:id/edit" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN"]}><EditEmployeePage /></ProtectedRoute>} />
      <Route path="/admin/branches" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN"]}><BranchesPage /></ProtectedRoute>} />
      <Route path="/admin/departments" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN"]}><DepartmentsPage /></ProtectedRoute>} />
      <Route path="/admin/attendance" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN", "MANAGER"]}><AttendancePage /></ProtectedRoute>} />
      <Route path="/admin/leaves" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN", "MANAGER"]}><LeavesPage /></ProtectedRoute>} />
      <Route path="/admin/payroll" element={<ProtectedRoute roles={["SUPER_ADMIN", "HR_ADMIN"]}><PayrollPage /></ProtectedRoute>} />

      <Route path="/employee/home" element={<ProtectedRoute roles={["EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"]}><EmployeeHomePage /></ProtectedRoute>} />
      <Route path="/employee/leaves" element={<ProtectedRoute roles={["EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"]}><EmployeeLeavesPage /></ProtectedRoute>} />
      <Route path="/employee/payslips" element={<ProtectedRoute roles={["EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"]}><EmployeePayslipsPage /></ProtectedRoute>} />
    </Routes>
  );
}
