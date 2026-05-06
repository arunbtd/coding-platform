import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Layout = () => {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/problems" className="brand">
          Code Geass
        </Link>
        <nav>
          <NavLink to="/problems">Problems</NavLink>
          <NavLink to="/leaderboard">Leaderboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="topbar-right">
          <span>{user?.name || "User"}</span>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
