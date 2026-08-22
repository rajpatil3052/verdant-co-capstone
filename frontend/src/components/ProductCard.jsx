import { Link } from "react-router-dom";
import StepBadge from "./StepBadge.jsx";
import RatingStars from "./RatingStars.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const outOfStock = product.stock <= 0;
  const lowStock = !outOfStock && product.stock <= 5;

  return (
    <div className="group flex flex-col bg-white/60 border border-sand rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-moss/5 transition-shadow">
      <Link
        to={`/product/${product._id}`}
        className="focus-ring relative block aspect-[4/3] overflow-hidden bg-sand"
      >
        {product.featured && (
          <span className="absolute top-2 left-2 z-10 text-[10px] font-mono uppercase tracking-wide bg-clay text-ivory px-2 py-1 rounded-full">
            Bestseller
          </span>
        )}
        {lowStock && (
          <span className="absolute top-2 right-2 z-10 text-[10px] font-mono uppercase tracking-wide bg-charcoal/85 text-ivory px-2 py-1 rounded-full">
            {product.stock} left
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="flex flex-col gap-2 p-4 flex-1">
        <StepBadge category={product.category} />
        <Link to={`/product/${product._id}`} className="focus-ring rounded">
          <h3 className="font-display text-lg leading-snug">{product.name}</h3>
        </Link>
        <RatingStars rating={product.rating} numReviews={product.numReviews} />
        <p className="text-sm text-charcoal/70 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-mono text-sm">₹{product.price}</span>
          <button
            onClick={() => addItem(product, 1)}
            disabled={outOfStock}
            className="focus-ring text-xs font-medium px-3 py-1.5 rounded-full bg-moss text-ivory hover:bg-moss-dark disabled:bg-sand disabled:text-charcoal/40 transition-colors"
          >
            {outOfStock ? "Sold out" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
