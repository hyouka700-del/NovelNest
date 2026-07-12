import { Link } from "react-router-dom";
function LoginPage() {
  return (
    <div className="login-container">
      <h1>Welcome Back</h1>

      <input
        type="email"
        placeholder="Enter your email"
      />

      <input
        type="password"
        placeholder="Enter your password"
      />

      <button>Login</button>

      <p>
          Don't have an account?{" "}
         <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default LoginPage;