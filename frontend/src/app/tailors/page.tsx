"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TAILORS, type GarmentCategory } from "@/data/mockData";

const SPECIALTIES: ("All" | GarmentCategory)[] = [
  "All",
  "Blouse",
  "Kurti",
  "Suit & Salwar",
  "Lehenga",
];

export default function TailorsPage() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState<"All" | GarmentCategory>("All");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "price-asc">("rating");

  const filteredTailors = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = TAILORS.filter((t) => {
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.bio.toLowerCase().includes(q);
      const matchesSpecialty =
        specialty === "All" || t.specialties.includes(specialty);
      const matchesAvailability = !onlyAvailable || t.available;
      return matchesQuery && matchesSpecialty && matchesAvailability;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    }
    return [...list].sort((a, b) => b.rating - a.rating);
  }, [search, specialty, onlyAvailable, sortBy]);

  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">VERIFIED WOMEN TAILORS</span>
        <h1>Find Your Perfect Tailor</h1>
        <p>
          Compare skills, ratings, stitching prices, and real-time availability
          before booking your doorstep pickup.
        </p>
      </section>

      <section className="section">
        <div className="filter-bar">
          <div className="filter-pills">
            {SPECIALTIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-pill ${specialty === item ? "active" : ""}`}
                onClick={() => setSpecialty(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <input
              type="text"
              className="filter-input"
              placeholder="Search by name or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <label className="checkbox-pill">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              Available Now
            </label>
            <select
              className="filter-select"
              aria-label="Sort tailors"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "rating" | "price-asc")
              }
            >
              <option value="rating">Top Rated</option>
              <option value="price-asc">Lowest Price</option>
            </select>
          </div>
        </div>

        <div className="tailors-grid">
          {filteredTailors.map((tailor) => (
            <article key={tailor.id} className="tailor-card">
              <div className="tailor-card-header">
                <div className="tailor-avatar">
                  {tailor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="tailor-title-row">
                    <h3>{tailor.name}</h3>
                    {tailor.verified && (
                      <span className="verified-badge">✓ Verified</span>
                    )}
                  </div>
                  <p className="tailor-location">
                    {tailor.city} • {tailor.experienceYears} yrs experience
                  </p>
                </div>
              </div>

              <p className="tailor-bio">{tailor.bio}</p>

              <div className="specialty-tags">
                {tailor.specialties.map((sp) => (
                  <span key={sp} className="badge">
                    {sp}
                  </span>
                ))}
              </div>

              <div className="tailor-stats-row">
                <span>
                  ★ <strong>{tailor.rating}</strong> ({tailor.reviewCount})
                </span>
                <span>{tailor.completedOrders} orders</span>
                <span
                  className={
                    tailor.available ? "status-available" : "status-busy"
                  }
                >
                  {tailor.available ? "● Available" : "● Busy"}
                </span>
              </div>

              <div className="card-footer-row">
                <strong className="price-tag">
                  ₹{tailor.startingPrice} <span>starting</span>
                </strong>
                <Link href={`/tailors/${tailor.id}`} className="btn btn-small">
                  View Profile →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
