"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "tailor" | "admin">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusMessage("Please enter both your email and password.");
      return;
    }
    router.push(`/dashboard/${role}`);
  };

  return (
    <section className="login-section">
      <div className="login-wrapper">
        <div className="login-info">
          <span className="eyebrow">WELCOME BACK TO TAILORSHOPE</span>
          <h1>
            Your Style,
            <br />
            Just a Click Away.
          </h1>
          <p>
            Sign in to manage your stitching orders, track doorstep pickups,
            or connect with your favourite women tailors.
          </p>
          <div className="trust-info">
            <span>✓ Verified Women Tailors</span>
            <span>✓ Doorstep Pickup</span>
            <span>✓ Secure Orders</span>
          </div>
        </div>

        <div className="login-card">
          <h2>Sign In</h2>
          <p className="login-subtitle">
            Choose your account type and enter your details.
          </p>

          <div
            className="role-tabs role-tabs-3"
            role="tablist"
            aria-label="Account type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "customer"}
              className={`role-tab ${role === "customer" ? "active" : ""}`}
              onClick={() => setRole("customer")}
            >
              Customer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "tailor"}
              className={`role-tab ${role === "tailor" ? "active" : ""}`}
              onClick={() => setRole("tailor")}
            >
              Women Tailor
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "admin"}
              className={`role-tab ${role === "admin" ? "active" : ""}`}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <div className="form-group">
              <label htmlFor="email">Email or Phone Number</label>
              <input
                id="email"
                type="text"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="password">Password</label>
                <Link href="#" className="forgot-link">
                  Forgot password?
                </Link>
              </div>
              <div className="password-input-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {statusMessage && (
              <div className="form-status" role="status">
                {statusMessage}
              </div>
            )}

            <button type="submit" className="btn login-submit">
              Sign In to Dashboard →
            </button>
          </form>

          <p className="login-footer-text">
            Quick preview:{" "}
            <Link href="/dashboard/customer">Customer</Link> •{" "}
            <Link href="/dashboard/tailor">Tailor</Link> •{" "}
            <Link href="/dashboard/admin">Admin</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
