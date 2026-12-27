import { Link, NavLink, Outlet } from "react-router-dom";

import ChatbotWidget from "../chat/ChatbotWidget";
import { useAuth } from "../../context/AuthContext";
import usePublicInfo from "../../hooks/usePublicInfo";

// Shell for pages visitors can open without logging in
function PublicLayout() {
  const { isAuthenticated, user } = useAuth();
  const { info } = usePublicInfo();

  const shortName = info?.college?.shortName || "SCMS";
  const name = info?.college?.name || "Smart College Management System";

  const navClass = ({ isActive }) => `nav-item${isActive ? " active" : ""}`;

  return (
    <div className="public-shell">
      <header className="public-nav glass">
        <div className="public-nav-inner">
          <Link to="/" className="public-brand">
            <div className="logo-bubble">{shortName[0]}</div>
            <div className="brand-text">
              <div>{shortName}</div>
              <div className="brand-sub">{name}</div>
            </div>
          </Link>

          <nav className="public-nav-links" aria-label="Main">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Dashboard
              </Link>
            ) : (
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        © {new Date().getFullYear()} {name}
      </footer>

      <ChatbotWidget key={user?._id || "guest"} />
    </div>
  );
}

export default PublicLayout;
