// import { Link } from "react-router-dom";

// export default function AdminLayout({ children }) {
//   return (
//     <div className="flex min-h-screen bg-slate-900 text-white">
//       <aside className="w-56 bg-slate-950 p-4 border-r border-slate-800">
//         <h2 className="font-bold mb-6">TriMode Admin</h2>
//         <nav className="space-y-2 text-sm">
//           <Link to="/" className="block p-2 hover:bg-slate-800 rounded">
//             Dashboard
//           </Link>
//           <Link
//             to="/conversations"
//             className="block p-2 hover:bg-slate-800 rounded"
//           >
//             Conversations
//           </Link>
//           <Link to="/tickets" className="block p-2 hover:bg-slate-800 rounded">
//             Tickets
//           </Link>
//           <Link to="/settings" className="block p-2 hover:bg-slate-800 rounded">
//             Settings
//           </Link>
//         </nav>
//       </aside>

//       <main className="flex-1">{children}</main>
//     </div>
//   );
// }

import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Conversations", path: "/conversations" },
  { label: "Tickets", path: "/tickets" },
  { label: "Settings", path: "/settings" },
];

export default function AdminLayout({ children, email, onLogout }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-slate-900 text-white">
      {/* Sidebar */}
      <aside className="w-60 bg-slate-950 border-r border-slate-800 flex flex-col">
        <div className="px-4 py-4 border-b border-slate-800">
          <h1 className="text-lg font-semibold">
            TriMode <span className="text-indigo-400">Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Multi-agent assistant control panel
          </p>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  "block px-3 py-2 rounded-lg text-sm " +
                  (active
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-4 py-3 border-t border-slate-800 text-xs text-slate-400">
          Logged in as <span className="text-slate-200">{email}</span>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6">
          <div className="text-sm text-slate-300">Admin Panel</div>
          <button
            onClick={onLogout}
            className="text-xs text-slate-300 hover:text-red-400"
          >
            Logout
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 bg-slate-900">{children}</main>
      </div>
    </div>
  );
}
