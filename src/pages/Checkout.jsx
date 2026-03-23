import { useState } from "react";

function Checkout() {
  // Controlled form fields
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  // Track if order was placed
  const [submitted, setSubmitted] = useState(false);

  // Update form field on change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) return;
    setSubmitted(true);
  };

  // Show success message after order is placed
  if (submitted) {
    return (
      <div className="success-box">
        <h2>✅ Order Placed!</h2>
        <p>Thank you, <strong>{form.name}</strong>. Your order is confirmed.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Checkout</h2>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Delivery Address</label>
          <input
            id="address"
            type="text"
            name="address"
            placeholder="Enter your address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;
