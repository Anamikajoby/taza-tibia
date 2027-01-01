import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy animate-enter animate-delay-1">
          <div className="eyebrow">Welcome to Taza Tibia</div>
          <h1>
            Slow mornings.
            <br />
            Warm cups.
            <br />
            Good company.
          </h1>
          <p>
            A cosy little corner for freshly brewed coffee, comforting food and
            conversations that last a little longer. Come in, settle down and
            make yourself at home.
          </p>

          <div className="hero-actions">
            <Link className="btn" href="/menu">
              Explore our menu
            </Link>
            <Link className="btn secondary" href="/reservation">
              Reserve a table
            </Link>
          </div>

          <div className="hero-note">
            Freshly prepared · Thoughtfully served · Always welcoming
          </div>
        </div>

        <div className="hero-art animate-enter animate-delay-2">
          <svg
            viewBox="0 0 600 520"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Illustrated cosy café interior"
          >
            <rect width="600" height="520" fill="#d9bd9c" />
            <path d="M0 370 Q300 330 600 370 V520 H0Z" fill="#b58b67" />
            <path d="M70 0 V520 M530 0 V520" stroke="#b28c68" strokeWidth="12" />
            <rect x="110" y="50" width="380" height="220" rx="12" fill="#f3e5cf" />
            <rect x="130" y="70" width="340" height="180" rx="6" fill="#8b9b86" />
            <path d="M300 70 V250 M130 160 H470" stroke="#f3e5cf" strokeWidth="12" />
            <circle cx="205" cy="125" r="38" fill="#e9c58f" />
            <path d="M160 250 Q190 185 230 250" fill="#c16e4c" />
            <circle cx="390" cy="122" r="28" fill="#eacb9b" />
            <path d="M350 250 Q385 180 425 250" fill="#b5a178" />
            <rect x="175" y="335" width="250" height="18" rx="8" fill="#704b35" />
            <path d="M195 353 L175 485 M405 353 L425 485" stroke="#704b35" strokeWidth="14" />
            <ellipse cx="300" cy="330" rx="105" ry="22" fill="#9d7654" />
            <path
              d="M240 275 Q240 240 300 240 Q360 240 360 275 L350 325 Q300 348 250 325Z"
              fill="#f8ead7"
            />
            <path
              d="M360 276 Q410 260 397 305 Q390 328 355 320"
              fill="none"
              stroke="#f8ead7"
              strokeWidth="16"
            />
            <path
              d="M255 275 Q300 255 345 275"
              stroke="#9b6346"
              strokeWidth="8"
              fill="none"
            />
            <path
              d="M300 235 Q285 210 300 195 Q315 178 300 160"
              stroke="#fff4e5"
              strokeWidth="5"
              fill="none"
              opacity=".8"
            />
            <path
              d="M90 355 Q55 310 75 280 Q105 290 110 330 M90 355 Q135 300 150 315 Q145 350 90 355"
              fill="#66745a"
            />
            <path
              d="M500 350 Q465 300 485 275 Q515 285 520 325 M500 350 Q545 300 560 315 Q555 350 500 350"
              fill="#66745a"
            />
            <path
              d="M0 470 Q150 445 300 470 T600 470"
              fill="none"
              stroke="#a77d59"
              strokeWidth="5"
            />
          </svg>
          <div className="hero-stamp">Made with a little extra warmth</div>
        </div>
      </section>

      <div className="features reveal">
        <div className="feature">
          <div className="feature-number">01</div>
          <h3>Made fresh</h3>
          <p>
            Every cup and plate is prepared with care, using ingredients chosen
            for quality and flavour.
          </p>
        </div>

        <div className="feature">
          <div className="feature-number">02</div>
          <h3>A place to pause</h3>
          <p>
            Settle into a comfortable space, catch up with friends or simply
            enjoy a quiet moment.
          </p>
        </div>

        <div className="feature">
          <div className="feature-number">03</div>
          <h3>Your favourites, delivered</h3>
          <p>
            Order from our menu and enjoy a little café comfort wherever you
            are.
          </p>
        </div>
      </div>

      <div className="section-head reveal">
        <div>
          <div className="eyebrow">A little something</div>
          <h2>Made for your moments</h2>
        </div>
        <Link className="btn secondary" href="/menu">
          View full menu
        </Link>
      </div>

      <p>
        From a morning cappuccino to an afternoon treat, there&apos;s always
        something worth slowing down for.
      </p>
    </main>
  );
}
