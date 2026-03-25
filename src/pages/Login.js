import { useState } from "react";
import API from "../api/api";

export default function Login() {
  const [user, setUser] = useState({ username: "", password: "" });

  // Handle standard login
  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", user);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      window.location.href = "/dashboard";
    } catch (err) {
      console.error(err);
      alert("Login failed. Please check your credentials.");
    }
  };

  // Centralized input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input 
        name="username"
        placeholder="Username"
        onChange={handleChange} 
      />

      <input 
        name="password"
        type="password" 
        placeholder="Password"
        onChange={handleChange} 
      />

      <button onClick={handleLogin}>Login</button>

      <div style={{ marginTop: "20px" }}>
        
        <a 
          href="http://localhost:4040/AssignmentBackend/oauth2/authorization/google"
          className="google-btn"
        >
          Sign in with Google
        </a>
      </div>
    </div>
  );
}