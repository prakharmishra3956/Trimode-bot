import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup({ apiBase }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch(`${apiBase}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Signup failed");

      setMessage("Signup successful. Please login.");
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="w-full max-w-sm bg-slate-800 p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Create Account
        </h2>

        {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
        {message && <p className="text-green-400 text-sm mb-2">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            placeholder="Name"
            className="w-full p-2 rounded bg-slate-900 border border-slate-700"
            onChange={onChange}
            value={form.name}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded bg-slate-900 border border-slate-700"
            onChange={onChange}
            value={form.email}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-2 rounded bg-slate-900 border border-slate-700"
            onChange={onChange}
            value={form.password}
            required
          />

          <button className="w-full bg-indigo-600 py-2 rounded">Sign Up</button>
        </form>

        <p className="text-xs mt-4 text-center text-slate-300">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
