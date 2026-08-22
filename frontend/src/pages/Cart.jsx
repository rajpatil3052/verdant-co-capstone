import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import StepBadge from "../components/StepBadge.jsx";

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-2xl mb-2">Your routine is empty</p>
        <p className="text-charcoal/60 mb-6">Add a few steps to get started.</p>
        <Link
          to="/"
          className="focus-ring inline-block rounded-full bg-moss text-ivory px-5 py-2.5 text-sm font-medium hover:bg-moss-dark"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl mb-1">Your Routine</h1>
      <p className="text-sm text-charcoal/60 mb-8">
        Kept in the order your skin needs them — cleanse, treat, moisturize, protect.
      </p>

      <ul className="flex flex-col gap-4 mb-8">
        {items.map((item) => (
          <li
            key={item.productId}
            className="flex items-center gap-4 border border-sand rounded-2xl p-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-xl object-cover bg-sand shrink-0"
            />
            <div className="flex-1 min-w-0">
              <StepBadge category={item.category} />
              <p className="font-display text-base mt-1 truncate">{item.name}</p>
              <p className="font-mono text-xs text-charcoal/60">₹{item.price} each</p>
            </div>
            <div className="flex items-center border border-sand rounded-full shrink-0">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="focus-ring w-8 h-8 text-charcoal/70 hover:text-charcoal"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="focus-ring w-8 h-8 text-charcoal/70 hover:text-charcoal"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              onClick={() => removeItem(item.productId)}
              className="focus-ring text-charcoal/40 hover:text-clay text-sm shrink-0"
              aria-label={`Remove ${item.name}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="border-t border-sand pt-6 flex items-center justify-between mb-6">
        <span className="font-display text-lg">Subtotal</span>
        <span className="font-mono text-lg">₹{subtotal}</span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="focus-ring w-full rounded-full bg-moss text-ivory py-3 text-sm font-medium hover:bg-moss-dark transition-colors"
      >
        Proceed to checkout
      </button>
    </div>
  );
}
