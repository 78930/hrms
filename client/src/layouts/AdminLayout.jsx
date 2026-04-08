import Sidebar from "../components/Sidebar";

export default function AdminLayout({ children, title }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-800">{title}</h2>
        </div>
        {children}
      </main>
    </div>
  );
}
