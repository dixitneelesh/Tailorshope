import Link from "next/link";
import { notFound } from "next/navigation";
import { TAILORS } from "@/data/mockData";

export function generateStaticParams() {
  return TAILORS.map((tailor) => ({ id: tailor.id }));
}

export default async function TailorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tailor = TAILORS.find((t) => t.id === id);

  if (!tailor) {
    notFound();
  }

  return (
    <main>
      <section className="page-banner">
        <div className="profile-banner-inner">
          <div className="tailor-avatar large">
            {tailor.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <span className="eyebrow">
              {tailor.verified ? "VERIFIED WOMAN TAILOR" : "TAILOR PROFILE"}
            </span>
            <h1>{tailor.name}</h1>
            <p>
              {tailor.city} • {tailor.experienceYears} years experience • ★{" "}
              {tailor.rating} ({tailor.reviewCount} reviews) •{" "}
              {tailor.completedOrders} orders completed
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="profile-grid">
          <div className="profile-main">
            <div className="panel-card">
              <h2>About {tailor.name}</h2>
              <p className="panel-text">{tailor.bio}</p>
              <div className="specialty-tags">
                {tailor.specialties.map((sp) => (
                  <span key={sp} className="badge">
                    {sp}
                  </span>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h2>Stitching Price List</h2>
              <div className="price-table">
                {tailor.priceList.map((row) => (
                  <div key={row.garment} className="price-row">
                    <span>{row.garment}</span>
                    <strong>₹{row.price}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h2>Customer Reviews</h2>
              <div className="reviews-list">
                {tailor.reviews.map((rev, idx) => (
                  <div key={idx} className="review-item">
                    <div className="review-head">
                      <strong>{rev.customer}</strong>
                      <span>{"★".repeat(rev.rating)}</span>
                    </div>
                    <p>{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="profile-sidebar">
            <div className="panel-card sticky-card">
              <span
                className={
                  tailor.available ? "status-available" : "status-busy"
                }
              >
                {tailor.available
                  ? "● Accepting New Orders"
                  : "● Currently Busy"}
              </span>
              <h3>Book Doorstep Stitching</h3>
              <p className="panel-text">
                Schedule fabric pickup and doorstep measurement with{" "}
                {tailor.name}. Pay securely via Razorpay or UPI.
              </p>
              <div className="sidebar-actions">
                <Link href="/dashboard/customer" className="btn login-submit">
                  Book With {tailor.name.split(" ")[0]} →
                </Link>
                <Link href="/tailors" className="btn btn-outline login-submit">
                  ← Back to All Tailors
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
