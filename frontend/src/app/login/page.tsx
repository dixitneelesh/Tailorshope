"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [role, setRole] = useState<"customer" | "tailor">("customer");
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
    setStatusMessage(
      `Welcome back! Signing in as ${role === "tailor" ? "a Tailor" : "a Customer"} (${email}).`
    );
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

          <div className="role-tabs" role="tablist" aria-label="Account type">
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
              Sign In →
            </button>
          </form>

          <p className="login-footer-text">
            New to Tailorshope?{" "}
            <Link href="/#tailors">Explore Tailors</Link> or{" "}
            <Link href="/#impact">Join as a Tailor</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
