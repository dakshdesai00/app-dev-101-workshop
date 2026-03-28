// @ts-nocheck
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  /*
    Live Coding Template: Login page state
  */
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/todos" replace />;
  }

  async function handleSubmit(event) {
    /*
      Live Coding Template: Login submit
    */
    // event.preventDefault();
    // setError("");
    // setIsSubmitting(true);

    // try {
    //   await login(form);
    //   navigate("/todos", { replace: true });
    // } catch (submitError) {
    //   setError(submitError.message || "Login failed");
    // } finally {
    //   setIsSubmitting(false);
    // }
  }

  return (
    <main className="shell">
      <section className="card auth-card">
        <h1>Welcome back</h1>
        <p className="subtitle">Login to manage your todos.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                // setForm((prev) => ({ ...prev, email: event.target.value }))
              }
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) =>
                // setForm((prev) => ({ ...prev, password: event.target.value }))
              }
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="inline-note">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
