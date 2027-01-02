"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  DESIGNS,
  ORDER_STAGES,
  SAMPLE_ORDERS,
  TAILORS,
  type OrderItem,
} from "@/data/mockData";

export default function CustomerDashboardPage() {
  const [orders, setOrders] = useState<OrderItem[]>(SAMPLE_ORDERS);
  const [selectedDesign, setSelectedDesign] = useState(DESIGNS[0].id);
  const [selectedTailor, setSelectedTailor] = useState(TAILORS[0].id);
  const [pickupDate, setPickupDate] = useState("2027-01-05");
  const [paymentMethod, setPaymentMethod] = useState<"Razorpay" | "UPI">(
    "UPI"
  );
  const [notifyVia, setNotifyVia] = useState<"WhatsApp" | "SMS">("WhatsApp");
  const [measurements, setMeasurements] = useState({
    bust: "34",
    waist: "28",
    hip: "38",
    shoulder: "14.5",
    sleeve: "15",
    length: "42",
  });
  const [toast, setToast] = useState<string | null>(null);

  const handlePlaceOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const design = DESIGNS.find((d) => d.id === selectedDesign) ?? DESIGNS[0];
    const tailor = TAILORS.find((t) => t.id === selectedTailor) ?? TAILORS[0];

    const newOrder: OrderItem = {
      id: `ORD-${1043 + orders.length}`,
      customerName: "You (Customer)",
      tailorName: tailor.name,
      designTitle: design.title,
      category: design.category,
      amount: design.basePrice,
      paymentMethod,
      paymentStatus: "Paid",
      stage: "Pickup Scheduled",
      pickupDate,
      deliveryDate: "Within " + design.turnaroundDays + " days",
      notificationChannel: notifyVia,
    };

    setOrders([newOrder, ...orders]);
    setToast(
      `Order ${newOrder.id} booked with ${tailor.name}! ${notifyVia} confirmation sent.`
    );
  };

  return (
    <main>
      <section className="page-banner">
        <div className="dashboard-header-row">
          <div>
            <span className="eyebrow">CUSTOMER DASHBOARD</span>
            <h1>Your Stitching Orders &amp; Measurements</h1>
            <p>
              Track pickup, measurement, stitching progress, and Razorpay/UPI
              payments in real time.
            </p>
          </div>
          <div className="dashboard-nav-pills">
            <Link href="/dashboard/customer" className="filter-pill active">
              Customer
            </Link>
            <Link href="/dashboard/tailor" className="filter-pill">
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
            <span>Active Orders</span>
            <strong>
              {orders.filter((o) => o.stage !== "Delivered").length}
            </strong>
          </div>
          <div className="stat-card">
            <span>Delivered Outfits</span>
            <strong>
              {orders.filter((o) => o.stage === "Delivered").length}
            </strong>
          </div>
          <div className="stat-card">
            <span>Saved Measurements</span>
            <strong>6 Fields</strong>
          </div>
          <div className="stat-card">
            <span>Alerts Enabled</span>
            <strong>WhatsApp &amp; SMS</strong>
          </div>
        </div>

        {toast && (
          <div className="form-status dashboard-toast" role="status">
            {toast}
          </div>
        )}

        <div className="dashboard-grid">
          <div className="dashboard-main">
            <div className="panel-card">
              <h2>Order Tracking</h2>
              <div className="orders-stack">
                {orders.map((order) => {
                  const currentIdx = ORDER_STAGES.indexOf(order.stage);
                  return (
                    <div key={order.id} className="order-track-card">
                      <div className="order-top-row">
                        <div>
                          <span className="badge">{order.id}</span>
                          <h3>{order.designTitle}</h3>
                          <p className="order-sub">
                            Tailor: <strong>{order.tailorName}</strong> •
                            Pickup: {order.pickupDate} • {order.paymentMethod} (
                            {order.paymentStatus})
                          </p>
                        </div>
                        <div className="order-amount">
                          <strong>₹{order.amount}</strong>
                          <small>{order.notificationChannel} Alerts</small>
                        </div>
                      </div>

                      <div className="stage-bar">
                        {ORDER_STAGES.map((stage, idx) => (
                          <div
                            key={stage}
                            className={`stage-step ${
                              idx <= currentIdx ? "completed" : ""
                            }`}
                          >
                            <span className="stage-dot" />
                            <small>{stage}</small>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-card">
              <h2>Saved Body Measurements (in inches)</h2>
              <div className="measurements-grid">
                {Object.entries(measurements).map(([key, value]) => (
                  <div key={key} className="form-group">
                    <label htmlFor={`m-${key}`}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                    <input
                      id={`m-${key}`}
                      type="text"
                      value={value}
                      onChange={(e) =>
                        setMeasurements({
                          ...measurements,
                          [key]: e.target.value,
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="dashboard-sidebar">
            <div className="panel-card">
              <h2>Book New Stitching Order</h2>
              <form onSubmit={handlePlaceOrder} className="login-form">
                <div className="form-group">
                  <label htmlFor="design-select">Choose Design</label>
                  <select
                    id="design-select"
                    className="filter-select full-width"
                    value={selectedDesign}
                    onChange={(e) => setSelectedDesign(e.target.value)}
                  >
                    {DESIGNS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title} (₹{d.basePrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="tailor-select">Choose Women Tailor</label>
                  <select
                    id="tailor-select"
                    className="filter-select full-width"
                    value={selectedTailor}
                    onChange={(e) => setSelectedTailor(e.target.value)}
                  >
                    {TAILORS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.city} • ★ {t.rating})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="pickup-date">Doorstep Pickup Date</label>
                  <input
                    id="pickup-date"
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="payment-method">Payment Method</label>
                  <select
                    id="payment-method"
                    className="filter-select full-width"
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as "Razorpay" | "UPI")
                    }
                  >
                    <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                    <option value="Razorpay">Razorpay (Card / Netbanking)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="notify-via">Order Updates Via</label>
                  <select
                    id="notify-via"
                    className="filter-select full-width"
                    value={notifyVia}
                    onChange={(e) =>
                      setNotifyVia(e.target.value as "WhatsApp" | "SMS")
                    }
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="SMS">SMS</option>
                  </select>
                </div>

                <button type="submit" className="btn login-submit">
                  Confirm &amp; Pay →
                </button>
              </form>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
