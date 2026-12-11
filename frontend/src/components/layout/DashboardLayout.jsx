import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function DashboardLayout({ links }) {
  const { user, logout } = useAuth();
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <aside className="border-b border-slate-800 bg-slate-900 p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <h1 className="text-xl font-bold text-emerald-400">EmployeeMS</h1>
        <p className="mb-6 text-xs uppercase tracking-widest text-slate-500">
          {user.role} portal
        </p>
        <nav className="flex gap-2 overflow-auto md:block">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `block whitespace-nowrap rounded-lg px-3 py-2 text-sm md:mb-1 ${isActive ? "bg-emerald-400 font-semibold text-slate-950" : "hover:bg-slate-800"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1 p-5 md:p-8">
        <header className="mb-7 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Welcome back,</p>
            <h2 className="text-2xl font-bold">{user.name}</h2>
          </div>
          <button
            onClick={logout}
            className="rounded-lg border border-slate-600 px-3 py-2 text-sm hover:border-rose-400 hover:text-rose-300"
          >
            Logout
          </button>
        </header>
        <Outlet />
      </div>
    </main>
  );
}
