import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { IconAlert } from "../../components/ui/Icons";
import { ROLE_OPTIONS } from "../../constants";

const initial = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "student",
};

function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(form);
      toast.success("Account created. You can sign in now.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card glass card" style={{ maxWidth: 460 }}>
        <div className="auth-brand">
          <div className="logo-bubble">S</div>
          <div>
            <h1 style={{ fontSize: 20 }}>Create an account</h1>
            <p className="text-sm text-muted">Join the SCMS campus portal</p>
          </div>
        </div>

        {error && (
          <div className="auth-alert">
            <IconAlert width={16} height={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="firstName">First name *</label>
              <input
                id="firstName"
                className="input"
                required
                value={form.firstName}
                onChange={(e) => update("firstName", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="lastName">Last name *</label>
              <input
                id="lastName"
                className="input"
                required
                value={form.lastName}
                onChange={(e) => update("lastName", e.target.value)}
              />
            </div>
            <div className="field span-2">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                className="input"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password *</label>
              <input
                id="password"
                type="password"
                className="input"
                required
                minLength={6}
                placeholder="Min 6 characters"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="role">I am a *</label>
              <select
                id="role"
                className="input"
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-8" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <div className="auth-foot">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
