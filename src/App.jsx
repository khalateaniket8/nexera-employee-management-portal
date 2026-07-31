import { createContext, useContext, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";

/* Axios + JWT interceptor */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pf_access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    if (error.response?.status === 403) alert("Access denied.");
    if (error.response?.status >= 500) alert("Server error.");
    return Promise.reject(error);
  }
);

/* Mock database */
const defaultEmployees = [
  {
    id: "1",
    name: "Aniket Khalate",
    email: "khalateaniket26@gmail.com",
    password: "12345678",
    role: "admin",
    title: "Administrator",
    department: "Management",
    avatar: "AK",
  },
  {
    id: "2",
    name: "Phoenix Baker",
    email: "employee@gmail.com",
    password: "employee123",
    role: "employee",
    title: "Product Designer",
    department: "Design",
    avatar: "PB",
  },
  {
    id: "3",
    name: "Lana Steiner",
    email: "lana@gmail.com",
    password: "lana123",
    role: "employee",
    title: "Frontend Engineer",
    department: "Engineering",
    avatar: "LS",
  },
];

const projects = [
  {
    id: "p1",
    name: "Nexera Employee Portal",
    progress: 72,
    color: "#7667e8",
    members: ["2", "3"],
  },
  {
    id: "p2",
    name: "Nexera Mobile App",
    progress: 45,
    color: "#20b895",
    members: ["2"],
  },
  {
    id: "p3",
    name: "Security Dashboard",
    progress: 89,
    color: "#f59e0b",
    members: ["3"],
  },
];

const delay = (data) =>
  new Promise((resolve) => setTimeout(() => resolve(data), 300));

const getEmployees = () =>
  JSON.parse(localStorage.getItem("pf_employees")) || defaultEmployees;

const saveEmployees = (employees) =>
  localStorage.setItem("pf_employees", JSON.stringify(employees));

const employeeService = {
  getAll: () => delay(getEmployees()),

  create: (data) => {
    const employee = {
      ...data,
      id: crypto.randomUUID(),
      password: "welcome123",
      avatar: data.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    saveEmployees([...getEmployees(), employee]);
    return delay(employee);
  },

  remove: (id) => {
    saveEmployees(getEmployees().filter((employee) => employee.id !== id));
    return delay(true);
  },
};

/* Authentication */
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("pf_user")) || null
  );

  function login(email, password) {
    const foundUser = getEmployees().find(
      (employee) =>
        employee.email.toLowerCase() === email.toLowerCase() &&
        employee.password === password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password.");
    }

    localStorage.setItem("pf_user", JSON.stringify(foundUser));
    localStorage.setItem("pf_access_token", crypto.randomUUID());
    setUser(foundUser);
  }

  function logout() {
    localStorage.removeItem("pf_user");
    localStorage.removeItem("pf_access_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

/* Login page */
function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("khalateaniket26@gmail.com");
  const [password, setPassword] = useState("12345678");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  function submit(event) {
    event.preventDefault();

    try {
      setError("");
      login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login">
      <section className="login-art nexera-art">
        <div className="login-brand">◈ Nexera Portal</div>

        <img
          className="nexera-image"
          src="/nexera.png"
          alt="Nexera technology portal"
        />

        <div className="art-copy">
          <p>SMART EMPLOYEE MANAGEMENT</p>
          <h1>Manage your team with clarity and confidence.</h1>
          <span>
            Securely manage employees, projects, roles, and notifications in
            one powerful portal.
          </span>
        </div>
      </section>

      <section className="login-form">
        <form onSubmit={submit}>
          <p className="eyebrow">WELCOME BACK</p>
          <h2>Sign in to Nexera Portal</h2>
          <p className="muted">Enter your details to continue.</p>

          {error && <p className="alert">{error}</p>}

          <label>
            Work email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          <button className="primary wide" type="submit">
            Sign in →
          </button>

          <div className="demo">
            <b>Demo Admin Login</b>
            <span>khalateaniket26@gmail.com</span>
          </div>
        </form>
      </section>
    </div>
  );
}

/* Sidebar layout */
function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="shell">
      <aside>
        <div className="brand">◈ Nexera</div>

        <div className="workspace">
          <small>WORKSPACE</small>
          <b>Nexera Technologies</b>
        </div>

        <nav>
          <NavLink to="/dashboard">⌂ Overview</NavLink>

          {user.role === "admin" && (
            <>
              <p className="nav-title">MANAGE</p>
              <NavLink to="/employees">♙ Employees</NavLink>
              <NavLink to="/projects">◈ Assign project</NavLink>
            </>
          )}

          <p className="nav-title">ACCOUNT</p>

          <button
            className="side-button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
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
          <span>Nexera / Employee Management</span>
          <div className="avatar">{user.avatar}</div>
        </header>

        {children}
      </main>
    </div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="card stat">
      <div>
        <span>{label}</span>
        <h2>{value}</h2>
        <small>↗ Updated today</small>
      </div>
      <div className="stat-icon">{icon}</div>
    </div>
  );
}

/* Dashboard */
function DashboardPage() {
  const { user } = useAuth();

  const visibleProjects =
    user.role === "admin"
      ? projects
      : projects.filter((project) => project.members.includes(user.id));

  const notifications = JSON.parse(
    localStorage.getItem("pf_notifications") || "[]"
  ).filter((notification) => notification.employeeId === user.id);

  return (
    <Layout>
      <div className="page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">DASHBOARD</p>
            <h1>Hello, {user.name.split(" ")[0]} 👋</h1>
            <p className="muted">Here is what is happening today.</p>
          </div>
        </div>

        <div className="stats">
          <Stat label="Active projects" value={visibleProjects.length} icon="◈" />
          <Stat label="Tasks due this week" value="12" icon="✓" />
          <Stat label="Profile complete" value="92%" icon="◎" />
        </div>

        <section className="card projects">
          <div className="card-title">
            <div>
              <h3>My projects</h3>
              <span>Your current assignments</span>
            </div>
          </div>

          {visibleProjects.map((project) => (
            <div className="project-row" key={project.id}>
              <div
                className="project-mark"
                style={{ background: project.color }}
              >
                {project.name[0]}
              </div>

              <div className="project-info">
                <b>{project.name}</b>
                <span>Active project</span>
                <div className="progress">
                  <i
                    style={{
                      width: `${project.progress}%`,
                      background: project.color,
                    }}
                  />
                </div>
              </div>

              <strong>{project.progress}%</strong>
            </div>
          ))}
        </section>

        {notifications.length > 0 && (
          <section className="card projects notification-box">
            <h3>Notifications</h3>
            {notifications.map((notification) => (
              <p key={notification.id}>
                <b>{notification.title}:</b> {notification.message}
              </p>
            ))}
          </section>
        )}
      </div>
    </Layout>
  );
}

/* Admin: employees */
function EmployeesPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    department: "Engineering",
    role: "employee",
  });

  const { data: employees = [], isLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: employeeService.getAll,
  });

  const createEmployee = useMutation({
    mutationFn: employeeService.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["employees"] }),
  });

  const removeEmployee = useMutation({
    mutationFn: employeeService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["employees"] }),
  });

  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  function addEmployee(event) {
    event.preventDefault();

    createEmployee.mutate(form, {
      onSuccess: () =>
        setForm({
          name: "",
          email: "",
          title: "",
          department: "Engineering",
          role: "employee",
        }),
    });
  }

  return (
    <Layout>
      <div className="page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">PEOPLE DIRECTORY</p>
            <h1>Employees</h1>
            <p className="muted">Manage employee details and roles.</p>
          </div>
        </div>

        <form className="card employee-form" onSubmit={addEmployee}>
          <h3>Add employee</h3>

          <div className="form-grid">
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              required
              type="email"
              placeholder="Work email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              required
              placeholder="Job title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button className="primary">
            {createEmployee.isPending ? "Saving..." : "Add employee"}
          </button>
        </form>

        <section className="card table-card">
          {isLoading ? (
            <p className="pad">Loading employees...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>ROLE</th>
                  <th>DEPARTMENT</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="person">
                        <div className="avatar">{employee.avatar}</div>
                        <div>
                          <b>{employee.name}</b>
                          <span>{employee.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`role ${employee.role}`}>
                        {employee.role}
                      </span>
                    </td>

                    <td>{employee.department}</td>

                    <td>
                      <button
                        className="delete"
                        onClick={() => {
                          if (window.confirm(`Delete ${employee.name}?`)) {
                            removeEmployee.mutate(employee.id);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </Layout>
  );
}

/* Admin: project assignment */
function ProjectsPage() {
  const { user } = useAuth();

  const { data: employees = [] } = useQuery({
    queryKey: ["employees"],
    queryFn: employeeService.getAll,
  });

  const [employeeId, setEmployeeId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [message, setMessage] = useState("");

  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  function assignProject(event) {
    event.preventDefault();

    const employee = employees.find((item) => item.id === employeeId);
    const project = projects.find((item) => item.id === projectId);

    if (!employee || !project) {
      setMessage("Please select employee and project.");
      return;
    }

    if (!project.members.includes(employeeId)) {
      project.members.push(employeeId);
    }

    const allNotifications = JSON.parse(
      localStorage.getItem("pf_notifications") || "[]"
    );

    allNotifications.unshift({
      id: crypto.randomUUID(),
      title: "New project assigned",
      message: `You were assigned to ${project.name}.`,
      employeeId,
    });

    localStorage.setItem("pf_notifications", JSON.stringify(allNotifications));
    setMessage(`${project.name} assigned to ${employee.name} successfully.`);
  }

  return (
    <Layout>
      <div className="page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">PROJECT MANAGEMENT</p>
            <h1>Assign project</h1>
            <p className="muted">Assign work and notify employees instantly.</p>
          </div>
        </div>

        <form className="card employee-form" onSubmit={assignProject}>
          <h3>New project assignment</h3>

          <div className="form-grid">
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
            >
              <option value="">Select employee</option>

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name} — {employee.title}
                </option>
              ))}
            </select>

            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
            >
              <option value="">Select project</option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <button className="primary">Assign project & notify</button>

          {message && <p className="success">{message}</p>}
        </form>
      </div>
    </Layout>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employees"
              element={
                <ProtectedRoute>
                  <EmployeesPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <ProjectsPage />
                </ProtectedRoute>
              }
            />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
