export default function UserProfile() {
  // later you can fetch actual user info from backend using the token
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-3">Profile</h1>
      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-200">
        <p>This is a placeholder profile page.</p>
        <p className="text-slate-400 mt-2">
          For the hackathon, it is enough to demonstrate:
        </p>
        <ul className="list-disc list-inside text-slate-300 mt-1">
          <li>Users log in and see a user-only area.</li>
          <li>Admins log in and see the admin dashboard.</li>
          <li>
            The decision is based purely on the <code>role</code> in JWT.
          </li>
        </ul>
      </div>
    </div>
  );
}
