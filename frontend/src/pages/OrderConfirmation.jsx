import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios.js";
import StepBadge from "../components/StepBadge.jsx";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((res) => {
        setOrder(res.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  if (status === "loading") {
    return <div className="max-w-xl mx-auto px-6 py-20 text-center text-charcoal/50">Loading…</div>;
  }

  if (status === "error" || !order) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-xl mb-2">Couldn't find that order</p>
        <Link to="/" className="focus-ring text-clay underline">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-16 text-center">
      <span className="inline-block text-4xl mb-4">✓</span>
      <h1 className="font-display text-3xl mb-2">Order placed</h1>
      <p className="text-charcoal/60 mb-8">
        Confirmation sent to {order.email}. Order ID: <span className="font-mono">{order._id}</span>
      </p>

      <ul className="text-left flex flex-col gap-3 mb-8">
        {order.items.map((item) => (
          <li
            key={item.product}
            className="flex items-center justify-between border border-sand rounded-xl px-4 py-3"
          >
            <div>
              <p className="font-display text-sm">{item.name}</p>
              <p className="font-mono text-xs text-charcoal/50">Qty {item.quantity}</p>
            </div>
            <span className="font-mono text-sm">₹{item.price * item.quantity}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-sand pt-5 mb-10">
        <span className="font-display text-lg">Total</span>
        <span className="font-mono text-lg">₹{order.totalAmount}</span>
      </div>

      <Link
        to="/"
        className="focus-ring inline-block rounded-full bg-moss text-ivory px-6 py-2.5 text-sm font-medium hover:bg-moss-dark"
      >
        Continue shopping
      </Link>
    </div>
  );
}
