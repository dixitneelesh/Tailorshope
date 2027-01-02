import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            YOUR PERSONAL TAILOR, AT YOUR DOORSTEP
          </span>

          <h1>
            Perfect Fit.
            <br />
            Beautiful You.
          </h1>

          <p>
            Discover talented women tailors, explore beautiful designs and get
            your favourite outfits stitched without stepping outside your home.
          </p>

          <div className="hero-buttons">
            <Link href="/tailors" className="btn">
              Find Your Tailor →
            </Link>

            <Link href="/catalogue" className="btn btn-outline">
              Explore Designs
            </Link>
          </div>

          <div className="trust-info">
            <span>✓ Verified Women Tailors</span>
            <span>✓ Doorstep Pickup</span>
            <span>✓ Quality Stitching</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="fashion-image">
            <div className="image-caption">
              <span>Made with love</span>
              <strong>Designed for you.</strong>
            </div>
          </div>

          <div className="floating-card">
            <span>✂</span>
            <div>
              <strong>Skilled Women Tailors</strong>
              <small>Empowering talent, one stitch at a time.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section" id="categories">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE OUR COLLECTION</span>
          <h2>Find Your Perfect Design</h2>
          <p>Choose your garment and discover styles you love.</p>
        </div>

        <div className="category-grid">
          <article className="category-card">
            <div className="category-image blouse">✿</div>
            <h3>Blouse</h3>
            <p>Traditional to designer styles</p>
            <Link href="/catalogue">Explore Designs →</Link>
          </article>

          <article className="category-card">
            <div className="category-image kurti">✿</div>
            <h3>Kurti</h3>
            <p>Elegant everyday fashion</p>
            <Link href="/catalogue">Explore Designs →</Link>
          </article>

          <article className="category-card">
            <div className="category-image suit">✿</div>
            <h3>Suit &amp; Salwar</h3>
            <p>Customised ethnic wear</p>
            <Link href="/catalogue">Explore Designs →</Link>
          </article>

          <article className="category-card">
            <div className="category-image lehenga">✿</div>
            <h3>Lehenga</h3>
            <p>Special occasion outfits</p>
            <Link href="/catalogue">Explore Designs →</Link>
          </article>
        </div>
      </section>

      {/* How it works */}
      <section className="section process" id="how">
        <div className="section-heading">
          <span className="eyebrow">SIMPLE AND CONVENIENT</span>
          <h2>Stitching Made Effortless</h2>
        </div>

        <div className="steps">
          <div className="step">
            <span>01</span>
            <h3>Choose a Design</h3>
            <p>Browse our catalogue and select your favourite outfit.</p>
          </div>

          <div className="step">
            <span>02</span>
            <h3>Select Your Tailor</h3>
            <p>Compare profiles, ratings, prices and availability.</p>
          </div>

          <div className="step">
            <span>03</span>
            <h3>Home Pickup</h3>
            <p>We arrange fabric pickup and doorstep measurements.</p>
          </div>

          <div className="step">
            <span>04</span>
            <h3>Get It Delivered</h3>
            <p>Track your order and receive your stitched outfit.</p>
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="impact" id="impact">
        <div>
          <span className="eyebrow">MORE THAN JUST STITCHING</span>
          <h2>Every Stitch Creates Hope.</h2>

          <p>
            We believe every talented woman deserves an opportunity to earn,
            grow and become financially independent. Tailorshope connects skilled
            women tailors with customers and supports their wellbeing.
          </p>

          <Link href="/login" className="btn btn-light">
            Join as a Tailor →
          </Link>
        </div>

        <div className="impact-symbol">♥</div>
      </section>

      {/* Tailor CTA */}
      <section className="tailor-cta" id="tailors">
        <h2>Looking for Your Perfect Tailor?</h2>
        <p>
          Explore talented tailors and find the right match for your style.
        </p>
        <Link href="/tailors" className="btn">
          Discover Tailors →
        </Link>
      </section>
    </>
  );
}
