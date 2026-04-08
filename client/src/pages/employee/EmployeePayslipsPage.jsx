import { useEffect, useState } from "react";
import api from "../../api/axios";
import EmployeeLayout from "../../layouts/EmployeeLayout";

export default function EmployeePayslipsPage() {
  const [payslips, setPayslips] = useState([]);

  useEffect(() => {
    const fetchPayslips = async () => {
      try {
        const res = await api.get("/payslips/mine");
        setPayslips(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPayslips();
  }, []);

  const downloadPdf = async (id) => {
    const token = localStorage.getItem("token");
    const url = `${import.meta.env.VITE_API_URL}/payslips/${id}/pdf`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error("Failed to download payslip");
    }

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = "payslip.pdf";
    a.click();

    window.URL.revokeObjectURL(blobUrl);
  };

  return (
    <EmployeeLayout title="My Payslips">
      <div className="space-y-4">
        {payslips.map((payslip) => (
          <div key={payslip.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="grid gap-4 md:grid-cols-5">
              <div>
                <p className="text-sm text-slate-500">Month / Year</p>
                <p className="font-semibold text-slate-800">
                  {payslip.month} / {payslip.year}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Gross Salary</p>
                <p className="font-semibold text-slate-800">₹ {payslip.grossSalary}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Deductions</p>
                <p className="font-semibold text-slate-800">₹ {payslip.deductions}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Net Salary</p>
                <p className="font-semibold text-slate-800">₹ {payslip.netSalary}</p>
              </div>
              <div className="flex items-center">
                <button
                  onClick={() => downloadPdf(payslip.id)}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        ))}

        {payslips.length === 0 && (
          <div className="rounded-2xl border bg-white p-6 text-slate-500">
            No payslips available yet.
          </div>
        )}
      </div>
    </EmployeeLayout>
  );
}
