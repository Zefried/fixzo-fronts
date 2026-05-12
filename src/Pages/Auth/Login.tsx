import { useState, useEffect, useContext } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import "./Styles/Login.css";
import logo from "../../assets/logo/dash.png";

import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import api from "../../api/axios";

interface Role {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

interface User {
  id: number;
  agent_unique_id: string | null;
  name: string;
  department_name: string | null;
  email: string | null;
  phone_number: string | null;
  email_verified_at: string | null;
  role_id: number | null;
  state_id: number | null;
  district_id: number | null;
  block_id: number | null;
  created_by: number | null;
  created_at: string | null;
  updated_at: string | null;
  role_name: string;
  role: Role;
}

interface LoginResponse {
  message: string;
  access_token: string;
  token_type: string;
  role: string;
  user: User;
}

interface ApiError {
  response?: {
    data?: {
      message?: string;
      errors?: Record<string, string[]>;
    };
  };
  message?: string;
}

export const Login = () => {
  const navigate = useNavigate();

  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AuthContext not found");
  }

  const { login, isAuthenticated } = auth;

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard/admin");
    }
  }, [isAuthenticated, navigate]);

  const [showPassword, setShowPassword] =
    useState(false);

  const [loginField, setLoginField] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!loginField || !password) {
      setError(
        "Please enter login and password"
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res =
        await api.post<LoginResponse>(
          "/login",
          {
            login: loginField,
            password,
          },
          {
            headers: {
              Accept: "application/json",
              "Content-Type":
                "application/json",
            },
          }
        );

      console.log(
        "Login API Response:",
        res.data
      );

      const {
        access_token,
        user,
        role,
        message,
      } = res.data;

      console.log("Login Response:", {
        message,
        role,
        token: access_token,
        user,
      });

      if (access_token && user) {
        login(access_token, user);

        localStorage.setItem(
          "token",
          access_token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );

        navigate("/dashboard/admin");
      } else {
        setError(
          "Invalid login response"
        );
      }
    } catch (err: unknown) {
      const error = err as ApiError;

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg-page lg-login-page">
      <div className="lg-bg-effects"></div>

      <div className="lg-grid-overlay"></div>

      <div className="lg-login-card">
        <div className="lg-login-header">
          <div className="lg-logo">
            <img
              src={logo}
              alt="Logo"
              style={{
                borderRadius: "30px",
                height: "40px",
                width: "40px",
              }}
            />
          </div>

          <h1 className="lg-title">
            Welcome Back
          </h1>

          <p className="lg-subtitle">
            Sign in to access your dashboard
          </p>
        </div>

        <form
          className="lg-login-body"
          onSubmit={handleSubmit}
        >
          <div className="lg-form-group">
            <label>Email or Phone</label>

            <div className="lg-input-wrapper">
              <Mail className="lg-icon lg-left" />

              <input
                type="text"
                placeholder="Enter email or phone"
                value={loginField}
                onChange={(e) => {
                  setLoginField(
                    e.target.value
                  );
                  setError("");
                }}
              />
            </div>
          </div>

          <div className="lg-form-group">
            <label>Password</label>

            <div className="lg-input-wrapper">
              <Lock className="lg-icon lg-left" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(
                    e.target.value
                  );
                  setError("");
                }}
              />

              <button
                type="button"
                className="lg-icon-btn"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                {showPassword ? (
                  <EyeOff />
                ) : (
                  <Eye />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="lg-error-text">
              {error}
            </p>
          )}

          <button
            className="lg-login-btn"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>
        </form>

        <p className="lg-login-note">
          Secure login powered by Laravel API 🔒
        </p>
      </div>
    </div>
  );
};