"use client";

import { FormEvent, useState } from "react";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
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
      setIsSubmitting(false);
    }, 350);
  };

  return (
    <main>
      <div className="eyebrow animate-enter animate-delay-1">We&apos;d love to hear from you</div>
      <h2 className="animate-enter animate-delay-2">How was your visit?</h2>
      <p className="menu-intro">
        Your thoughts help us make every visit a little better.
      </p>

      <div className="two-col reveal">
        <div className="panel">
          <h3>Share your experience</h3>

          <form className="feedback-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="feedbackName">Your name</label>
                <input
                  id="feedbackName"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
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
                >
                  <option value="">Choose a rating</option>
                  <option value="5">Excellent – 5/5</option>
                  <option value="4">Very good – 4/5</option>
                  <option value="3">Good – 3/5</option>
                  <option value="2">Could be better – 2/5</option>
                  <option value="1">Poor – 1/5</option>
                </select>
              </div>

              <div className="field full">
                <label htmlFor="feedbackText">Your feedback</label>
                <textarea
                  id="feedbackText"
                  required
                  placeholder="Tell us about your experience..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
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
