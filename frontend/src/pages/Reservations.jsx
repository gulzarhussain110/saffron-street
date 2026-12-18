import { useState } from "react";

const emptyForm = {
  name: "",
  phone: "",
  booking_date: "",
  booking_time: "",
  guests: 2,
};

function Reservations() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: Number(form.guests) }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(
          `Thank you, ${data.name}! Your table for ${data.guests} on ${data.booking_date} ` +
            `at ${data.booking_time.slice(0, 5)} is booked. Booking number: ${data.id}`
        );
        setForm(emptyForm);
      } else {
        setError(typeof data.detail === "string" ? data.detail : "Please check your details and try again.");
      }
    } catch {
      setError("Could not reach the restaurant server. Please try again later.");
    }
  }

  return (
    <section>
      <h1>Book a table</h1>

      <form className="reservation-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Phone
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
        </label>

        <label>
          Date
          <input type="date" name="booking_date" min={today} value={form.booking_date} onChange={handleChange} required />
        </label>

        <label>
          Time
          <input type="time" name="booking_time" value={form.booking_time} onChange={handleChange} required />
        </label>

        <label>
          Guests
          <input type="number" name="guests" min="1" max="12" value={form.guests} onChange={handleChange} required />
        </label>

        <button type="submit">Book table</button>
      </form>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default Reservations;