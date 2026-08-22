import { useEffect, useState } from "react";
import api from "../api/axios.js";

const STATUS_STYLE = {
  pending: "bg-sand text-charcoal/70",
  confirmed: "bg-sage text-moss-dark",
  shipped: "bg-sage text-moss-dark",
  delivered: "bg-moss text-ivory",
  cancelled: "bg-clay/20 text-clay",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api
      .get("/orders")
      .then((res) => {
        setOrders(res.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl mb-8">Order History</h1>

      {status === "loading" && <p className="text-charcoal/50">Loading…</p>}

      {status === "error" && (
        <p className="text-charcoal/60">Couldn't load orders. Is the backend running?</p>
      )}

      {status === "success" && orders.length === 0 && (
        <p className="text-charcoal/60">No orders placed yet.</p>
      )}

      {status === "success" && orders.length > 0 && (
        <ul className="flex flex-col gap-4">
          {orders.map((order) => (
            <li key={order._id} className="border border-sand rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-display text-base">{order.customerName}</p>
                  <p className="font-mono text-xs text-charcoal/50">
                    {new Date(order.createdAt).toLocaleDateString()} · {order._id}
                  </p>
                </div>
                <span
                  className={`text-xs font-mono px-2.5 py-1 rounded-full capitalize ${
                    STATUS_STYLE[order.status] || "bg-sand"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-charcoal/70 mb-2">
                {order.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
              </p>
              <p className="font-mono text-sm">₹{order.totalAmount}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
