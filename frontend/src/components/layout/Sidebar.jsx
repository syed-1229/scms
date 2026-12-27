import { NavLink } from "react-router-dom";

import { getNavForRole } from "./navConfig";
import { IconHome, IconLogout } from "../ui/Icons";
import { useAuth } from "../../context/AuthContext";

function Sidebar({ open, onNavigate }) {
  const { user, logout } = useAuth();
  const sections = getNavForRole(user.role);

  return (
    <aside className={`sidebar${open ? " open" : ""}`}>
      <div className="sidebar-brand">
        <div className="logo-bubble">S</div>
        <div>
          <div className="name">SCMS</div>
          <div className="sub">Campus Suite</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="sidebar-section-label">{section.label}</div>
            {section.links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                onClick={onNavigate}
              >
                <link.icon />
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-foot">
        <NavLink to="/" className="sidebar-link subtle" onClick={onNavigate}>
          <IconHome />
          College website
        </NavLink>
        <button type="button" className="btn btn-ghost btn-block" onClick={logout}>
          <IconLogout />
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
