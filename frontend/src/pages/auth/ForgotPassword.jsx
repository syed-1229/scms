import { useState } from "react";
import { Link } from "react-router-dom";

import authApi from "../../api/auth.api";
import { IconAlert, IconCheckCircle } from "../../components/ui/Icons";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await authApi.forgotPassword({ email });
      setStatus(res.message || "If that email exists, a reset link has been sent.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card glass card">
        <div className="auth-brand">
          <div className="logo-bubble">S</div>
          <div>
            <h1 style={{ fontSize: 20 }}>Reset your password</h1>
            <p className="text-sm text-muted">We'll email you a reset link</p>
          </div>
        </div>

        {error && (
          <div className="auth-alert">
            <IconAlert width={16} height={16} />
            <span>{error}</span>
          </div>
        )}

        {status ? (
          <div
            className="auth-alert"
            style={{ background: "var(--success-soft)", color: "var(--success)" }}
          >
            <IconCheckCircle width={16} height={16} />
            <span>{status}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? "Sending…" : "Send reset link"}
            </button>
          </form>
        )}

        <div className="auth-foot">
          <Link to="/login">Back to sign in</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
