"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PENDING_TAILOR_APPLICATIONS,
  SAMPLE_ORDERS,
  TAILORS,
} from "@/data/mockData";

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState(
    PENDING_TAILOR_APPLICATIONS
  );

  const handleDecision = (id: string, decision: "Verified" | "Rejected") => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: decision } : app))
    );
  };

  const totalRevenue = SAMPLE_ORDERS.reduce((sum, o) => sum + o.amount, 0);

  return (
    <main>
      <section className="page-banner">
        <div className="dashboard-header-row">
          <div>
            <span className="eyebrow">ADMIN &amp; OPERATIONS</span>
            <h1>Tailorshope Operations Center</h1>
            <p>
              Monitor platform revenue, order fulfillment, Razorpay/UPI
              settlements, and women tailor verification.
            </p>
          </div>
          <div className="dashboard-nav-pills">
            <Link href="/dashboard/customer" className="filter-pill">
              Customer
            </Link>
            <Link href="/dashboard/tailor" className="filter-pill">
              Tailor View
            </Link>
            <Link href="/dashboard/admin" className="filter-pill active">
              Admin View
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="stats-grid">
          <div className="stat-card">
            <span>Platform Revenue</span>
            <strong>₹{totalRevenue.toLocaleString("en-IN")}</strong>
          </div>
          <div className="stat-card">
            <span>Total Orders</span>
            <strong>{SAMPLE_ORDERS.length}</strong>
          </div>
          <div className="stat-card">
            <span>Verified Women Tailors</span>
            <strong>{TAILORS.filter((t) => t.verified).length}</strong>
          </div>
          <div className="stat-card">
            <span>Pending Verifications</span>
            <strong>
              {
                applications.filter((a) => a.status === "Pending Verification")
                  .length
              }
            </strong>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: "28px" }}>
          <h2>Women Tailor Verification Queue</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Application</th>
                  <th>Name</th>
                  <th>City</th>
                  <th>Specialty</th>
                  <th>Status</th>
                  <th>Operations</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <strong>{app.id}</strong>
                    </td>
                    <td>
                      {app.name} ({app.experience})
                    </td>
                    <td>{app.city}</td>
                    <td>{app.specialty}</td>
                    <td>
                      <span className="stage-pill">{app.status}</span>
                    </td>
                    <td>
                      <div className="action-btn-group">
                        <button
                          type="button"
                          className="btn btn-small"
                          onClick={() => handleDecision(app.id, "Verified")}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-small btn-outline"
                          onClick={() => handleDecision(app.id, "Rejected")}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-card">
          <h2>Recent Orders &amp; Payments (Razorpay / UPI)</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Tailor</th>
                  <th>Payment</th>
                  <th>Stage</th>
                  <th>Alerts</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ORDERS.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>
                    <td>{order.customerName}</td>
                    <td>{order.tailorName}</td>
                    <td>
                      ₹{order.amount} via {order.paymentMethod} (
                      {order.paymentStatus})
                    </td>
                    <td>
                      <span className="stage-pill">{order.stage}</span>
                    </td>
                    <td>{order.notificationChannel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
