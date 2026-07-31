import { useAuth } from "../context/AuthContext";
import { store } from "../services/mockStore";

export default function DashboardPage() {
  const { user } = useAuth();
  const projects = store.projects();

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">
            {user.role === "admin" ? "ADMIN OVERVIEW" : "GOOD MORNING"}
          </p>

          <h1>Hello, {user.name.split(" ")[0]} 👋</h1>

          <p className="muted">
            Here is what is happening across your workspace today.
          </p>
        </div>
      </div>

      <div className="stats">
        <div className="card stat">
          <div>
            <span>Active projects</span>
            <h2>{projects.length}</h2>
            <small>↗ 8% from last month</small>
          </div>
          <div className="stat-icon">◈</div>
        </div>

        <div className="card stat">
          <div>
            <span>Tasks due this week</span>
            <h2>12</h2>
            <small>↗ 4% from last month</small>
          </div>
          <div className="stat-icon">✓</div>
        </div>

        <div className="card stat">
          <div>
            <span>Profile complete</span>
            <h2>92%</h2>
            <small>↗ Updated today</small>
          </div>
          <div className="stat-icon">◎</div>
        </div>
      </div>

      <section className="card projects">
        <div className="card-title">
          <div>
            <h3>My projects</h3>
            <span>Your current assignments</span>
          </div>
        </div>

        {projects.map((project) => (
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
    </div>
  );
}