import { useState } from "react";

export default function Login({ onLoginSuccess, apiBase }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // ✅ BACKEND ENDPOINT – confirm path with your friend
      const res = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // assume backend returns { token: "JWT_TOKEN" }
      if (!data.token) {
        throw new Error("No token returned from backend");
      }

      onLoginSuccess(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-slate-900 text-white"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f172a", color: "#fff" }}
    >
      <div 
        className="w-full max-w-sm bg-slate-800 rounded-xl p-6 shadow-lg"
        style={{ width: "100%", maxWidth: "24rem", background: "#1e293b", borderRadius: "0.75rem", padding: "1.5rem", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
      >
        <h1 className="text-2xl font-semibold mb-4 text-center">
          TriMode Login
        </h1>
        <p className="text-sm mb-4 text-slate-300 text-center">
          Login as user or admin (role is decided from backend).
        </p>

        {error && (
          <div className="mb-3 text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
