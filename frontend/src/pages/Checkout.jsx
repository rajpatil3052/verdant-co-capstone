import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";

const initialForm = { customerName: "", email: "", phone: "", address: "" };

function validate(form) {
  const errors = {};
  if (!form.customerName.trim()) errors.customerName = "Name is required";
  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email";
  }
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) {
    errors.phone = "Enter a 10-digit phone number";
  }
  if (!form.address.trim()) errors.address = "Shipping address is required";
  return errors;
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-2xl mb-2">Nothing to check out</p>
        <Link to="/" className="focus-ring text-clay underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await api.post("/orders", {
        ...form,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      });
      clearCart();
      navigate(`/order-confirmation/${res.data._id}`);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || "Something went wrong placing your order. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    { name: "customerName", label: "Full name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone number", type: "tel" },
  ];

  return (
    <div className="max-w-lg mx-auto px-6 py-12">
      <h1 className="font-display text-3xl mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className="block text-sm font-medium mb-1">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              value={form[f.name]}
              onChange={handleChange}
              className={`focus-ring w-full rounded-xl border bg-white/60 px-4 py-2.5 text-sm ${
                errors[f.name] ? "border-clay" : "border-sand"
              }`}
            />
            {errors[f.name] && <p className="text-clay text-xs mt-1">{errors[f.name]}</p>}
          </div>
        ))}

        <div>
          <label htmlFor="address" className="block text-sm font-medium mb-1">
            Shipping address
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            value={form.address}
            onChange={handleChange}
            className={`focus-ring w-full rounded-xl border bg-white/60 px-4 py-2.5 text-sm ${
              errors.address ? "border-clay" : "border-sand"
            }`}
          />
          {errors.address && <p className="text-clay text-xs mt-1">{errors.address}</p>}
        </div>

        <div className="border-t border-sand pt-5 flex items-center justify-between">
          <span className="font-display text-lg">Total</span>
          <span className="font-mono text-lg">₹{subtotal}</span>
        </div>

        {submitError && (
          <p className="text-clay text-sm bg-clay/10 rounded-xl px-4 py-3">{submitError}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="focus-ring w-full rounded-full bg-moss text-ivory py-3 text-sm font-medium hover:bg-moss-dark disabled:opacity-60 transition-colors"
        >
          {submitting ? "Placing order…" : "Place order"}
        </button>
      </form>
    </div>
  );
}
