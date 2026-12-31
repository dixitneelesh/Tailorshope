import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <Link href="/" className="logo">
        Tailorshope<span>.</span>
      </Link>
      <p>Stitching Skills. Empowering Women.</p>
      <small>© 2026 Tailorshope. All rights reserved.</small>
    </footer>
  );
}
