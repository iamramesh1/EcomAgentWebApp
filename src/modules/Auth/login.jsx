import "./login.css";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {

  showSuccess,
  showError,
  showWarning,

} from "../../shared/utils/alert";
import {
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaFacebookF,
} from "react-icons/fa";

import { loginSuccess } from "./authSlice";
import authService from "./authservice";
function Login() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loginHandler = async (e) => {

  e.preventDefault();

  try {

    // ============================
    // VALIDATION
    // ============================

    if (!formData.email) {

      return showWarning(
        "Email Required",
        "Please enter your email"
      );
    }

    if (!formData.password) {

      return showWarning(
        "Password Required",
        "Please enter your password"
      );
    }

    setLoading(true);

    // ============================
    // API CALL
    // ============================

    const response =
      await authService.login(
        formData
      );

    // ============================
    // SAVE REDUX
    // ============================

    dispatch(
      loginSuccess(response)
    );

    // ============================
    // SUCCESS ALERT
    // ============================

    await showSuccess(
      "Login Successful",
      `Welcome ${response.user.name}`
    );

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

    showError(

      "Login Failed",

      error?.response?.data?.message ||

      "Invalid credentials"
    );

  } finally {

    setLoading(false);
  }
};
  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="login-left">

        <div className="overlay"></div>

        <div className="left-content">

          <h1>
            Digital Commerce Agent
          </h1>

          <p>
            AI Powered Ecommerce Automation Platform
          </p>

          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4"
            alt="login"
          />

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        <div className="login-card">

          <h2>
            Welcome Back
          </h2>

          <p className="sub-text">
            Login to continue
          </p>

          <form onSubmit={loginHandler}>

            {/* EMAIL */}
            <div className="input-group">

              <FaEnvelope className="input-icon" />

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={changeHandler}
                required
              />

            </div>

            {/* PASSWORD */}
            <div className="input-group">

              <FaLock className="input-icon" />

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={changeHandler}
                required
              />

            </div>

            {/* OPTIONS */}
            <div className="options">

              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-btn"
            >
              {
                loading
                  ? "Please wait..."
                  : "Login"
              }
            </button>

            {/* DIVIDER */}
            <div className="divider">
              OR
            </div>

            {/* SOCIAL LOGIN */}
            <div className="social-buttons">

              <button
                type="button"
                className="google-btn"
              >
                <FaGoogle />
              </button>

              <button
                type="button"
                className="facebook-btn"
              >
                <FaFacebookF />
              </button>

            </div>

            {/* SIGNUP */}
            <div className="signup-text">

              Don't have an account?

              <Link to="/register">
                Sign Up
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;