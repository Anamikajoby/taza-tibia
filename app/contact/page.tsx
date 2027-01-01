"use client";

export default function ContactPage() {
  return (
    <main>
      <div className="eyebrow animate-enter animate-delay-1">Come say hello</div>
      <h2 className="animate-enter animate-delay-2">Find your way to us.</h2>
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

          <button
            type="button"
            className="btn"
            onClick={() =>
              window.open(
                "https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala",
                "_blank"
              )
            }
          >
            Get directions
          </button>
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
