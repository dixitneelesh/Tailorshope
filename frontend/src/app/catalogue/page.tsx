"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DESIGNS, type GarmentCategory } from "@/data/mockData";

const CATEGORIES: ("All" | GarmentCategory)[] = [
  "All",
  "Blouse",
  "Kurti",
  "Suit & Salwar",
  "Lehenga",
];

export default function CataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GarmentCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">(
    "default"
  );

  const filteredDesigns = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = DESIGNS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.styleTag.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">EXPLORE OUR COLLECTION</span>
        <h1>Stitching Design Catalogue</h1>
        <p>
          Choose from curated blouse, kurti, suit, and lehenga styles tailored
          to your exact measurements.
        </p>
      </section>

      <section className="section">
        <div className="filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <input
              type="text"
              className="filter-input"
              placeholder="Search designs or styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="filter-select"
              aria-label="Sort designs"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "default" | "price-asc" | "price-desc"
                )
              }
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredDesigns.length === 0 ? (
          <div className="empty-state">
            <h3>No designs match your search</h3>
            <p>Try clearing your filter or searching for another outfit style.</p>
          </div>
        ) : (
          <div className="catalogue-grid">
            {filteredDesigns.map((design) => (
              <article key={design.id} className="category-card catalogue-card">
                <div className={`category-image ${design.gradientClass}`}>
                  ✿
                </div>
                <div className="card-meta-row">
                  <span className="badge">{design.category}</span>
                  <span className="turnaround">
                    {design.turnaroundDays} days
                  </span>
                </div>
                <h3>{design.title}</h3>
                <p>{design.description}</p>
                <div className="card-footer-row">
                  <strong className="price-tag">
                    ₹{design.basePrice} <span>onwards</span>
                  </strong>
                  <Link
                    href={`/tailors?specialty=${encodeURIComponent(
                      design.category
                    )}`}
                  >
                    Select Tailor →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
