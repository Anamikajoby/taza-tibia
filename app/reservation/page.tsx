"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { SLOT_CAPACITY, getToday } from "@/lib/data";
import { useApp } from "@/components/AppProvider";

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function ReservationPage() {
  const { showToast } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("");
  const [occasion, setOccasion] = useState("Just a visit");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    setMinDate(getToday());
  }, []);

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const errors: Record<string, string> = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!phone.trim()) errors.phone = "Please enter a phone number.";
  if (!date) errors.date = "Please choose a date.";
  else if (minDate && date < minDate)
    errors.date = "Please select today or a future date.";
  if (!time) errors.time = "Please choose a preferred time.";
  if (!guests) errors.guests = "Please choose the number of guests.";

  const showError = (field: string) =>
    Boolean((touched[field] || submitted) && errors[field]);

  const [availabilityMsg, setAvailabilityMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    id?: string;
    name?: string;
    guests?: number;
    date?: string;
    time?: string;
    error?: string;
  } | null>(null);

  const checkAvailability = async () => {
    setConfirmation(null);
    const guestCount = Number(guests);

    if (!date || !time || !guestCount) {
      setAvailabilityMsg(
        "Please choose a date, time and number of guests."
      );
      return;
    }

    if (date < getToday()) {
      setAvailabilityMsg("Please select today or a future date.");
      return;
    }

    try {
      const res = await fetch(
        `/api/reservations/availability?date=${encodeURIComponent(date)}&timeSlot=${encodeURIComponent(time)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setAvailabilityMsg(data.error ?? "Unable to check availability.");
        return;
      }

      const remaining = Number(data.remainingSeats ?? 0);

      if (guestCount > remaining || remaining <= 0) {
        setAvailabilityMsg(
          "Sorry, there are not enough seats available for this time slot. Please choose another time."
        );
      } else {
        setAvailabilityMsg(
          `Good news! Reservations are available for ${guestCount} guest(s). ${remaining} seats are currently available before your booking.`
        );
      }
    } catch {
      setAvailabilityMsg("Unable to reach the server. Please try again.");
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setAvailabilityMsg(null);

    if (Object.keys(errors).length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const guestCount = Number(guests);

    if (date < getToday()) {
      setConfirmation({ error: "Please select today or a future date." });
      return;
    }

    setIsSubmitting(true);
    setConfirmation(null);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          date,
          timeSlot: time,
          guests: guestCount,
          occasion,
          specialRequests: notes.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setConfirmation({
          error:
            data.error ??
            "Sorry, this time slot no longer has enough seats. Please choose another time.",
        });
        return;
      }

      const saved = data.reservation;
      setConfirmation({
        id: saved.id,
        name: saved.name,
        guests: saved.guests,
        date: saved.date,
        time: saved.timeSlot,
      });

      setName("");
      setPhone("");
      setDate("");
      setTime("");
      setGuests("");
      setOccasion("Just a visit");
      setNotes("");
      setSubmitted(false);
      setTouched({});
      showToast(`Reservation ${saved.id} confirmed!`);
    } catch {
      setConfirmation({
        error: "Unable to reach the server. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <Link href="/" className="back-link">
        ← Back to Welcome
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">Save yourself a seat</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>Let&apos;s make a little room for you.</h1>
      <p className="menu-intro">
        Planning a catch-up, a quiet coffee or a meal with friends? Reserve a
        table before you arrive.
      </p>

      <div className="two-col reveal">
        <div className="panel">
          <h3>Table reservation</h3>
          <p className="small-intro">
            Choose your preferred date, time and party size to check
            availability.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="resName">Your name</label>
                <input
                  id="resName"
                  required
                  placeholder="Full name"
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
                <label htmlFor="resPhone">Phone number</label>
                <input
                  id="resPhone"
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={() => markTouched("phone")}
                  aria-invalid={showError("phone")}
                />
                {showError("phone") && (
                  <span className="field-error">{errors.phone}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="resDate">Date</label>
                <input
                  id="resDate"
                  required
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  onBlur={() => markTouched("date")}
                  aria-invalid={showError("date")}
                />
                {showError("date") && (
                  <span className="field-error">{errors.date}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="resTime">Preferred time</label>
                <select
                  id="resTime"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  onBlur={() => markTouched("time")}
                  aria-invalid={showError("time")}
                >
                  <option value="">Choose a time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {showError("time") && (
                  <span className="field-error">{errors.time}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="resGuests">Number of guests</label>
                <select
                  id="resGuests"
                  required
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  onBlur={() => markTouched("guests")}
                  aria-invalid={showError("guests")}
                >
                  <option value="">Choose guests</option>
                  {guestOptions.map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "person" : "people"}
                    </option>
                  ))}
                </select>
                {showError("guests") && (
                  <span className="field-error">{errors.guests}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="resOccasion">Occasion (optional)</label>
                <select
                  id="resOccasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                >
                  <option>Just a visit</option>
                  <option>Birthday</option>
                  <option>Friends gathering</option>
                  <option>Family meal</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="field full">
                <label htmlFor="resNotes">Special requests</label>
                <textarea
                  id="resNotes"
                  placeholder="Any preferences we should know about?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={checkAvailability}
              >
                Check availability
              </button>
              <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Confirming...
                  </>
                ) : (
                  "Confirm reservation"
                )}
              </button>
            </div>

            {availabilityMsg && (
              <div className="notice show">{availabilityMsg}</div>
            )}

            {confirmation && (
              <div className="notice show">
                {confirmation.error ? (
                  confirmation.error
                ) : (
                  <>
                    Your reservation has been confirmed.
                    <br />
                    Reservation ID: <strong>{confirmation.id}</strong>
                    <br />
                    Name: {confirmation.name}
                    <br />
                    Guests: {confirmation.guests}
                    <br />
                    Date: {confirmation.date}
                    <br />
                    Time: {confirmation.time}
                  </>
                )}
              </div>
            )}
          </form>
        </div>

        <div className="panel">
          <div className="eyebrow">A few helpful details</div>
          <h3>Before you visit</h3>
          <p className="details-intro">
            We welcome reservations for small gatherings, catch-ups and everyday
            café visits.
          </p>
          <hr />

          <div className="contact-item">
            <strong>Opening hours</strong>
            <p>Every day, 9:00 AM – 9:00 PM</p>
          </div>

          <div className="contact-item">
            <strong>Reservation capacity</strong>
            <p>Up to {SLOT_CAPACITY} guests per time slot in this demo.</p>
          </div>

          <div className="contact-item">
            <strong>Need to make a change?</strong>
            <p>Contact us directly and we&apos;ll be happy to help.</p>
          </div>

          <p className="capacity-note">
            Availability is calculated using reservations saved in this browser.
            This demonstration does not connect to a shared booking server.
          </p>
        </div>
      </div>
    </main>
  );
}
