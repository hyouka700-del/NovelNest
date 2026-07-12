import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <div className="login-container">
      <h1>Create Your Account</h1>

      <input
        type="text"
        placeholder="Username"
      />

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
      />

      <input
        type="password"
        placeholder="Confirm Password"
      />

      <div className="role-selection">
        <label>
          <input type="radio" name="role" />
          Reader
        </label>

        <label>
          <input type="radio" name="role" />
          Writer
        </label>
      </div>

      <button>Create Account</button>

      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default RegisterPage;