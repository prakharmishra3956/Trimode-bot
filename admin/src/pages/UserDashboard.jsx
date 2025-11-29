export default function UserDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-3">Welcome to TriMode</h1>
      <p className="text-slate-300 text-sm mb-4">
        This is the user dashboard. From here, you can interact with the
        assistant on the main website (SalesIQ widget) and view basic info.
      </p>

      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-200">
        <p className="mb-2">Demo content:</p>
        <ul className="list-disc list-inside text-slate-300">
          <li>
            Your conversations are handled by Productivity, E-commerce or
            Support agents.
          </li>
          <li>
            Admins can view and manage conversations from their separate admin
            panel.
          </li>
          <li>
            Your role is <span className="text-indigo-300">user</span>, so you
            don’t see admin tools.
          </li>
        </ul>
      </div>
    </div>
  );
}
