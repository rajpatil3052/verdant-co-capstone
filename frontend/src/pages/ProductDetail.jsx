import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import StepBadge from "../components/StepBadge.jsx";
import RatingStars from "../components/RatingStars.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setStatus("loading");
    setAdded(false);
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setStatus("success");
      })
      .catch((err) => {
        setStatus(err.response?.status === 404 ? "not-found" : "error");
      });
  }, [id]);

  if (status === "loading") {
    return <div className="max-w-3xl mx-auto px-6 py-16 animate-pulse text-charcoal/50">Loading…</div>;
  }

  if (status === "not-found") {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="font-display text-xl mb-2">Product not found</p>
        <Link to="/" className="focus-ring text-clay underline">
          Back to shop
        </Link>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="font-display text-xl mb-2">Couldn't load this product</p>
        <p className="text-sm text-charcoal/60">Check your connection and try again.</p>
      </div>
    );
  }

  const outOfStock = product.stock <= 0;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 grid sm:grid-cols-2 gap-10">
      <div className="aspect-square rounded-2xl overflow-hidden bg-sand">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <StepBadge category={product.category} />
        <h1 className="font-display text-3xl mt-3 mb-2">{product.name}</h1>
        <div className="mb-3">
          <RatingStars rating={product.rating} numReviews={product.numReviews} size="lg" />
        </div>
        <p className="font-mono text-lg text-clay mb-4">₹{product.price}</p>
        <p className="text-charcoal/70 mb-6 leading-relaxed">{product.description}</p>

        <p className="text-xs font-mono text-charcoal/50 mb-6">
          Suits: {product.skinType?.join(", ") || "all skin types"} · {product.stock} in stock
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center border border-sand rounded-full">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="focus-ring w-9 h-9 text-charcoal/70 hover:text-charcoal"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center font-mono text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="focus-ring w-9 h-9 text-charcoal/70 hover:text-charcoal"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            disabled={outOfStock}
            onClick={() => {
              addItem(product, quantity);
              setAdded(true);
            }}
            className="focus-ring flex-1 rounded-full bg-moss text-ivory py-2.5 text-sm font-medium hover:bg-moss-dark disabled:bg-sand disabled:text-charcoal/40 transition-colors"
          >
            {outOfStock ? "Sold out" : "Add to routine"}
          </button>
        </div>

        {added && (
          <div className="mt-4 flex items-center justify-between text-sm bg-sage/60 rounded-xl px-4 py-3">
            <span>Added to your routine.</span>
            <button onClick={() => navigate("/cart")} className="focus-ring underline font-medium">
              View cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
