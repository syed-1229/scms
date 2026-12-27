import { useState } from "react";

import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import authApi from "../../api/auth.api";
import PageHeader from "../../components/ui/PageHeader";
import Badge from "../../components/ui/Badge";
import { STATUS_BADGE } from "../../constants";

function initials(user) {
  return `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();
}

function Profile() {
  const { user } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirm) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await authApi.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success("Password updated successfully.");
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader title="My Profile" description="Your account details and security settings." />

      <div className="section-grid">
        <div className="card glass">
          <div className="flex items-center gap-16 mb-16">
            <div className="avatar" style={{ width: 56, height: 56, fontSize: 20 }}>
              {initials(user)}
            </div>
            <div>
              <h2>
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-sm text-muted">{user.email}</p>
            </div>
          </div>

          <hr className="divider" />

          <div className="flex justify-between mb-16">
            <span className="text-sm text-muted">Role</span>
            <Badge tone="neutral">{user.role}</Badge>
          </div>
          <div className="flex justify-between mb-16">
            <span className="text-sm text-muted">Status</span>
            <Badge tone={STATUS_BADGE[user.status] || "neutral"}>{user.status}</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Last login</span>
            <span className="text-sm">
              {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "—"}
            </span>
          </div>
        </div>

        <div className="card glass">
          <h2 className="mb-16">Change password</h2>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="currentPassword">Current password</label>
              <input
                id="currentPassword"
                type="password"
                required
                className="input"
                value={form.currentPassword}
                onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="newPassword">New password</label>
              <input
                id="newPassword"
                type="password"
                required
                minLength={6}
                className="input"
                value={form.newPassword}
                onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm new password</label>
              <input
                id="confirm"
                type="password"
                required
                minLength={6}
                className="input"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Updating…" : "Update password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
