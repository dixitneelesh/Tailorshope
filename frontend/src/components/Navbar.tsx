import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="logo">
        Tailorshope<span>.</span>
      </Link>

      <nav>
        <Link href="/#home">Home</Link>
        <Link href="/#categories">Catalogue</Link>
        <Link href="/#how">How It Works</Link>
        <Link href="/#impact">Our Mission</Link>
      </nav>

      <div className="nav-actions">
        <Link href="/login" className="login">
          Login
        </Link>
        <Link href="/#tailors" className="btn btn-small">
          Find a Tailor
        </Link>
      </div>
    </header>
  );
}
