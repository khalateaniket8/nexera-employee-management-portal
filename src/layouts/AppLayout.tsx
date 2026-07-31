import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="shell">
      <aside>
        <div className="brand">✦ PeopleFlow</div>

        <div className="workspace">
          <small>WORKSPACE</small>
          <b>Acme Corporation</b>
        </div>

        <nav>
          <NavLink to="/dashboard">⌂ Overview</NavLink>

          {user.role === "admin" && (
            <>
              <p className="nav-title">MANAGE</p>
              <NavLink to="/admin/employees">♙ Employees</NavLink>
              <NavLink to="/admin/projects">◈ Projects</NavLink>
            </>
          )}

          <p className="nav-title">ACCOUNT</p>
          <button className="side-button" onClick={handleLogout}>
            ↪ Log out
          </button>
        </nav>

        <div className="user-mini">
          <div className="avatar">{user.avatar}</div>
          <div>
            <b>{user.name}</b>
            <small>{user.email}</small>
          </div>
        </div>
      </aside>

      <main>
        <header>
          <div className="crumb">PeopleFlow / My workspace</div>
          <div className="avatar">{user.avatar}</div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}