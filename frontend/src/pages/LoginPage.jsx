import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Button from "../components/common/Button.jsx";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user)
    return <Navigate to={user.role === "admin" ? "/admin" : "/employee"} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const loggedInUser = await login({ email, password, role });
      navigate(loggedInUser.role === "admin" ? "/admin" : "/employee");
    } catch (requestError) {
      setError(requestError.message);
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl"
      >
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
          EmployeeMS
        </p>
        <h1 className="mb-6 text-3xl font-bold">Sign in</h1>
        <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={
              role === "admin"
                ? "rounded bg-emerald-400 py-2 font-semibold text-slate-950"
                : "py-2"
            }
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => {
              setRole("employee");
              setEmail("");
              setPassword("");
            }}
            className={
              role === "employee"
                ? "rounded bg-emerald-400 py-2 font-semibold text-slate-950"
                : "py-2"
            }
          >
            Employee
          </button>
        </div>
        <div className="space-y-3">
          <input
            className="field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <input
            className="field"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button className="w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </div>
      </form>
    </main>
  );
}
