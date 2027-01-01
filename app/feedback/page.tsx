"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";

interface Review {
  id: number;
  name: string;
  rating: number;
  message: string;
  createdAt?: string;
}

export default function FeedbackPage() {
  const { showToast } = useApp();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/feedback")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: { reviews: Review[] }) => {
        if (active) setReviews(data.reviews ?? []);
      })
      .catch(() => {
        if (active) setReviews([]);
      })
      .finally(() => {
        if (active) setReviewsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const errors: Record<string, string> = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!rating) errors.rating = "Please choose a rating.";
  if (!text.trim()) errors.text = "Please share a few words about your visit.";

  const showError = (field: string) =>
    Boolean((touched[field] || submitted) && errors[field]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    setMessage(null);
    const trimmedName = name.trim();

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: email.trim(),
          rating: Number(rating),
          message: text.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(
          data.error ?? "Failed to submit feedback. Please try again."
        );
        return;
      }

      if (data.review) {
        setReviews((prev) => [data.review as Review, ...prev]);
      }

      setMessage(
        `Thank you, ${trimmedName}! We appreciate you taking the time to share your experience.`
      );
      setName("");
      setEmail("");
      setRating("");
      setText("");
      setSubmitted(false);
      setTouched({});
      showToast("Feedback sent. Thank you!");
    } catch {
      setMessage("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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
            {reviewsLoading ? (
              <p className="capacity-note">
                <span className="spinner" aria-hidden="true" /> Loading
                reviews...
              </p>
            ) : reviews.length === 0 ? (
              <p className="capacity-note">
                No reviews yet. Be the first to share your experience!
              </p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="review">
                  <div className="stars">
                    {"★".repeat(Math.max(1, Math.min(5, review.rating)))}
                  </div>
                  <p>&ldquo;{review.message}&rdquo;</p>
                  <strong>— {review.name}</strong>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
