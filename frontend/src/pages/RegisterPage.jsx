// @ts-nocheck
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


// Register user, store JWT, and redirect to todos page.
export default function RegisterPage() {
  /*
    Live Coding Template: Register page state
  */
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/todos" replace />;
  }

  async function handleSubmit(event) {
    /*
      Live Coding Template: Register submit
    */
    // event.preventDefault();
    // setError("");
    // setIsSubmitting(true);

    // try {
    //   await register(form);
    //   navigate("/todos", { replace: true });
    // } catch (submitError) {
    //   setError(submitError.message || "Registration failed");
    // } finally {
    //   setIsSubmitting(false);
    // }
  }

  return (
    <main className="shell">
      <section className="card auth-card">
        <h1>Create account</h1>
        <p className="subtitle">Start managing your tasks in one place.</p>

        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Name
            <input
              type="text"
              value={form.name}
              onChange={(event) =>
                // setForm((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
          </label>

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
              minLength={6}
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="inline-note">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}
