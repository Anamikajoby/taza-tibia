import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit Taza Tibia at 12 Rose Street, Fort Kochi, Kerala. Opening hours, phone, email, and directions.",
};

export default function ContactPage() {
  return (
    <main>
      <Link href="/" className="back-link">
        ← Back to Welcome
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">Come say hello</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>Find your way to us.</h1>
      <p className="menu-intro">
        There&apos;s always a warm cup waiting. We&apos;d love to welcome you.
      </p>

      <div className="contact-grid reveal">
        <div className="panel">
          <h3>Visit Taza Tibia</h3>

          <div className="contact-item">
            <strong>Our address</strong>
            <p>12 Rose Street, Fort Kochi, Kerala, India</p>
          </div>

          <div className="contact-item">
            <strong>Call us</strong>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <strong>Email</strong>
            <p>hello@tazatibia.com</p>
          </div>

          <div className="contact-item">
            <strong>Opening hours</strong>
            <p>
              Monday – Sunday
              <br />
              9:00 AM – 9:00 PM
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Get directions
          </a>
        </div>

        <iframe
          className="map-frame"
          title="Map showing Fort Kochi"
          src="https://www.google.com/maps?q=Fort%20Kochi%20Kerala&output=embed"
          loading="lazy"
        />
      </div>
    </main>
  );
}
