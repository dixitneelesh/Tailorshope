"use client";

import { useState } from "react";
import Link from "next/link";
import { ORDER_STAGES, SAMPLE_ORDERS, type OrderItem } from "@/data/mockData";

export default function TailorDashboardPage() {
  const [available, setAvailable] = useState(true);
  const [orders, setOrders] = useState<OrderItem[]>(SAMPLE_ORDERS);

  const advanceStage = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_STAGES.indexOf(order.stage);
        const nextIdx = Math.min(idx + 1, ORDER_STAGES.length - 1);
        return { ...order, stage: ORDER_STAGES[nextIdx] };
      })
    );
  };

  return (
    <main>
      <section className="page-banner">
        <div className="dashboard-header-row">
          <div>
            <span className="eyebrow">WOMEN TAILOR WORKSPACE</span>
            <h1>Tailor Orders &amp; Earnings</h1>
            <p>
              Manage assigned stitching orders, update progress stages, and
              control your daily availability.
            </p>
          </div>
          <div className="dashboard-nav-pills">
            <Link href="/dashboard/customer" className="filter-pill">
              Customer
            </Link>
            <Link href="/dashboard/tailor" className="filter-pill active">
              Tailor View
            </Link>
            <Link href="/dashboard/admin" className="filter-pill">
              Admin View
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="stats-grid">
          <div className="stat-card">
            <span>Assigned Orders</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="stat-card">
            <span>Monthly Earnings</span>
            <strong>₹18,450</strong>
          </div>
          <div className="stat-card">
            <span>Average Rating</span>
            <strong>★ 4.9</strong>
          </div>
          <div className="stat-card">
            <span>Availability Status</span>
            <button
              type="button"
              className={`availability-toggle ${available ? "on" : "off"}`}
              onClick={() => setAvailable((prev) => !prev)}
            >
              {available ? "● Available for Orders" : "● Currently Busy"}
            </button>
          </div>
        </div>

        <div className="panel-card">
          <h2>Active Stitching Queue</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Outfit &amp; Category</th>
                  <th>Amount</th>
                  <th>Current Stage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const isDone = order.stage === "Delivered";
                  return (
                    <tr key={order.id}>
                      <td>
                        <strong>{order.id}</strong>
                      </td>
                      <td>{order.customerName}</td>
                      <td>
                        {order.designTitle}{" "}
                        <span className="badge">{order.category}</span>
                      </td>
                      <td>₹{order.amount}</td>
                      <td>
                        <span className="stage-pill">{order.stage}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-small"
                          disabled={isDone}
                          onClick={() => advanceStage(order.id)}
                        >
                          {isDone ? "Completed" : "Next Stage →"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
