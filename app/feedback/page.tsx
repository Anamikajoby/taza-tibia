"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useApp } from "@/components/AppProvider";

const guestReviews = [
  {
    name: "Ananya",
    text: "A lovely place to spend a slow afternoon. The coffee was wonderful and the atmosphere felt like home.",
  },
  {
    name: "Rahul",
    text: "The food was fresh, the staff were welcoming and the whole experience was lovely.",
  },
  {
    name: "Meera",
    text: "A cosy little café with great desserts. Definitely coming back!",
  },
];

export default function FeedbackPage() {
  const { showToast } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState<string | null>(null);

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const errors: Record<string, string> = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!rating) errors.rating = "Please choose a rating.";
  if (!text.trim()) errors.text = "Please share a few words about your visit.";

  const showError = (field: string) =>
    Boolean((touched[field] || submitted) && errors[field]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setIsSubmitting(true);
    const trimmedName = name.trim();
    window.setTimeout(() => {
      setMessage(
        `Thank you, ${trimmedName}! We appreciate you taking the time to share your experience.`
      );
      setName("");
      setEmail("");
      setRating("");
      setText("");
      setSubmitted(false);
      setTouched({});
      setIsSubmitting(false);
      showToast("Feedback sent. Thank you!");
    }, 350);
  };

  return (
    <main>
      <Link href="/" className="back-link">
        ← Back to Welcome
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">We&apos;d love to hear from you</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>How was your visit?</h1>
      <p className="menu-intro">
        Your thoughts help us make every visit a little better.
      </p>

      <div className="two-col reveal">
        <div className="panel">
          <h3>Share your experience</h3>

          <form className="feedback-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="feedbackName">Your name</label>
                <input
                  id="feedbackName"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => markTouched("name")}
                  aria-invalid={showError("name")}
                />
                {showError("name") && (
                  <span className="field-error">{errors.name}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="feedbackEmail">Email address</label>
                <input
                  id="feedbackEmail"
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field full">
                <label htmlFor="feedbackRating">How would you rate us?</label>
                <select
                  id="feedbackRating"
                  required
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  onBlur={() => markTouched("rating")}
                  aria-invalid={showError("rating")}
                >
                  <option value="">Choose a rating</option>
                  <option value="5">Excellent – 5/5</option>
                  <option value="4">Very good – 4/5</option>
                  <option value="3">Good – 3/5</option>
                  <option value="2">Could be better – 2/5</option>
                  <option value="1">Poor – 1/5</option>
                </select>
                {showError("rating") && (
                  <span className="field-error">{errors.rating}</span>
                )}
              </div>

              <div className="field full">
                <label htmlFor="feedbackText">Your feedback</label>
                <textarea
                  id="feedbackText"
                  required
                  placeholder="Tell us about your experience..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onBlur={() => markTouched("text")}
                  aria-invalid={showError("text")}
                />
                {showError("text") && (
                  <span className="field-error">{errors.text}</span>
                )}
              </div>
            </div>

            <button
              className="btn form-actions"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                "Send feedback"
              )}
            </button>

            {message && <div className="notice show">{message}</div>}
          </form>
        </div>

        <div>
          <div className="eyebrow">Kind words</div>
          <h3>A little love from our guests</h3>

          <div className="review-grid single-column">
            {guestReviews.map((review) => (
              <div key={review.name} className="review">
                <div className="stars">★★★★★</div>
                <p>&ldquo;{review.text}&rdquo;</p>
                <strong>— {review.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
