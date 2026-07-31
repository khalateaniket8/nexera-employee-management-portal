import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("khalateaniket26@gmail.com");
  const [password, setPassword] = useState("12345678");
  const [error, setError] = useState("");

  function handleSubmit(event) {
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
    src={nexeraImage}
    alt="Nexera technology"
  />

  <div className="art-copy">
    <p>SMART EMPLOYEE MANAGEMENT</p>
    <h1>Manage your team with clarity and confidence.</h1>
    <span>
      Securely manage employees, projects, roles, and notifications in one
      portal.
    </span>
  </div>
</section>

      <section className="login-form">
        <form onSubmit={handleSubmit}>
          <p className="eyebrow">WELCOME BACK</p>
          <h2>Sign in to your workspace</h2>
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
            <b>Demo accounts</b>
            <span>Admin: olivia@peopleflow.io</span>
            <span>Employee: phoenix@peopleflow.io</span>
          </div>
        </form>
      </section>
    </div>
  );
}