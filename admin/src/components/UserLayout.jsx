import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Profile", path: "/profile" },
];

export default function UserLayout({ children, email, onLogout }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6">
        <div className="text-sm font-medium">
          TriMode Assistant – User Portal
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-300">
          <span>{email}</span>
          <button onClick={onLogout} className="hover:text-red-400">
            Logout
          </button>
        </div>
      </header>

      <div className="flex-1 flex">
        <aside className="w-48 border-r border-slate-800 p-4 text-sm">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  "block px-3 py-2 rounded-lg mb-1 " +
                  (active
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
