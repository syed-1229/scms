import { useNavigate } from "react-router-dom";

import { IconMenu, IconUser } from "../ui/Icons";
import { useAuth } from "../../context/AuthContext";

function initials(user) {
  return `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();
}

function Topbar({ onToggleSidebar }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="flex items-center gap-12">
        <button
          type="button"
          className="menu-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
        >
          <IconMenu width={18} height={18} />
        </button>
        <div>
          <div className="page-title">Smart Collage Management System</div>
          <div className="page-subtitle">Welcome back, {user.firstName}</div>
        </div>
      </div>

      <button type="button" className="user-chip" onClick={() => navigate("/profile")}>
        <div className="avatar">{initials(user) || <IconUser width={14} height={14} />}</div>
        <div className="who">
          <div className="n">
            {user.firstName} {user.lastName}
          </div>
          <div className="r">{user.role}</div>
        </div>
      </button>
    </header>
  );
}

export default Topbar;
