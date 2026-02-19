import { useMemo, useState } from "react";

const SERVICE_OPTIONS = ["Standard", "XL", "Luxury", "Airport", "Package"];

function isValidPhone(value) {
  // Basic: allow digits, spaces, (), +, -, must contain at least 10 digits total
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10;
}

function isFutureDateTime(value) {
  // value from <input type="datetime-local"> is "YYYY-MM-DDTHH:mm"
  if (!value) return false;
  const selected = new Date(value);
  const now = new Date();
  return selected.getTime() > now.getTime();
}

export default function BookRide() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Standard",
    pickup: "",
    dropoff: "",
    dateTime: "",
    passengers: 1,
    notes: "",
  });

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e = {};

    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.phone.trim()) e.phone = "Phone is required.";
    else if (!isValidPhone(form.phone)) e.phone = "Enter a valid phone number (10+ digits).";

    if (!form.pickup.trim()) e.pickup = "Pickup location is required.";
    if (!form.dropoff.trim()) e.dropoff = "Drop-off location is required.";
    if (form.pickup.trim() && form.dropoff.trim() && form.pickup.trim() === form.dropoff.trim()) {
      e.dropoff = "Drop-off must be different from pickup.";
    }

    if (!form.dateTime) e.dateTime = "Pickup date & time is required.";
    else if (!isFutureDateTime(form.dateTime)) e.dateTime = "Choose a future date & time.";

    const passengersNum = Number(form.passengers);
    if (!Number.isFinite(passengersNum) || passengersNum < 1) {
      e.passengers = "Passengers must be at least 1.";
    } else if (passengersNum > 6 && form.service !== "XL") {
      e.passengers = "For more than 6 passengers, please choose XL.";
    }

    if (!SERVICE_OPTIONS.includes(form.service)) e.service = "Select a valid service.";

    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function updateField(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "passengers" ? Number(value) : value,
    }));
  }

  function markTouched(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);

    // Mark all fields touched to show validation messages
    setTouched({
      name: true,
      phone: true,
      service: true,
      pickup: true,
      dropoff: true,
      dateTime: true,
      passengers: true,
      notes: true,
    });

    if (!isValid) return;

    // Front-end starter: simulate success (no backend)
    alert(
      `Ride booked!\n\nService: ${form.service}\nPickup: ${form.pickup}\nDrop-off: ${form.dropoff}\nWhen: ${form.dateTime}`
    );

    // Optional: reset
    setForm({
      name: "",
      phone: "",
      service: "Standard",
      pickup: "",
      dropoff: "",
      dateTime: "",
      passengers: 1,
      notes: "",
    });
    setTouched({});
    setSubmitted(false);
  }

  const showError = (field) => (touched[field] || submitted) && errors[field];

  return (
    <section className="card">
      <h1>Book a Ride</h1>
      <p className="lead">
        Fill out the form below to request a taxi. (Front-end starter with basic validation.)
      </p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="formRow">
          <label>
            Full Name *
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              onBlur={markTouched}
              placeholder="Your name"
            />
            {showError("name") && <span className="error">{errors.name}</span>}
          </label>

          <label>
            Phone *
            <input
              name="phone"
              value={form.phone}
              onChange={updateField}
              onBlur={markTouched}
              placeholder="(555) 555-5555"
            />
            {showError("phone") && <span className="error">{errors.phone}</span>}
          </label>
        </div>

        <div className="formRow">
          <label>
            Service *
            <select
              name="service"
              value={form.service}
              onChange={updateField}
              onBlur={markTouched}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option value={opt} key={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {showError("service") && <span className="error">{errors.service}</span>}
          </label>

          <label>
            Passengers *
            <input
              type="number"
              name="passengers"
              min="1"
              max="10"
              value={form.passengers}
              onChange={updateField}
              onBlur={markTouched}
            />
            {showError("passengers") && <span className="error">{errors.passengers}</span>}
          </label>
        </div>

        <label>
          Pickup Location *
          <input
            name="pickup"
            value={form.pickup}
            onChange={updateField}
            onBlur={markTouched}
            placeholder="123 Broadway, New York, NY"
          />
          {showError("pickup") && <span className="error">{errors.pickup}</span>}
        </label>

        <label>
          Drop-off Location *
          <input
            name="dropoff"
            value={form.dropoff}
            onChange={updateField}
            onBlur={markTouched}
            placeholder="456 7th Ave, New York, NY"
          />
          {showError("dropoff") && <span className="error">{errors.dropoff}</span>}
        </label>

        <label>
          Pickup Date & Time *
          <input
            type="datetime-local"
            name="dateTime"
            value={form.dateTime}
            onChange={updateField}
            onBlur={markTouched}
          />
          {showError("dateTime") && <span className="error">{errors.dateTime}</span>}
        </label>

        <label>
          Notes (optional)
          <textarea
            name="notes"
            value={form.notes}
            onChange={updateField}
            onBlur={markTouched}
            placeholder="Any special instructions?"
            rows={4}
          />
        </label>

        <div className="ctaRow">
          <button className="btn" type="submit" disabled={!isValid && submitted}>
            Confirm Booking
          </button>
          {!isValid && submitted && (
            <p className="muted">Please fix the highlighted fields.</p>
          )}
        </div>
      </form>
    </section>
  );
}
