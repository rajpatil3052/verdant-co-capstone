import { useEffect, useState } from "react";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIES = [
  { value: "", label: "All steps" },
  { value: "cleanse", label: "01 Cleanse" },
  { value: "treat", label: "02 Treat" },
  { value: "moisturize", label: "03 Moisturize" },
  { value: "protect", label: "04 Protect" },
  { value: "tools", label: "Tools" },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      setStatus("loading");
      try {
        const params = {};
        if (category) params.category = category;
        if (search) params.search = search;
        const res = await api.get("/products", { params, signal: controller.signal });
        setProducts(res.data);
        setStatus("success");
      } catch (err) {
        if (err.name !== "CanceledError") setStatus("error");
      }
    };
    const debounce = setTimeout(fetchProducts, 300);
    return () => {
      clearTimeout(debounce);
      controller.abort();
    };
  }, [category, search]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <section className="mb-12">
        <p className="font-mono text-xs tracking-widest text-clay uppercase mb-3">
          A routine, not a routine, in that order
        </p>
        <h1 className="font-display text-4xl sm:text-5xl leading-tight max-w-2xl">
          Skincare that follows the order your skin actually needs.
        </h1>
        <p className="mt-4 text-charcoal/70 max-w-xl">
          Four steps. Cleanse, treat, moisturize, protect. Shop by step below, and your cart
          will keep them in order for you.
        </p>
      </section>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="focus-ring flex-1 rounded-full border border-sand bg-white/60 px-4 py-2 text-sm"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`focus-ring shrink-0 rounded-full px-3 py-2 text-xs font-mono border transition-colors ${
                category === c.value
                  ? "bg-moss text-ivory border-moss"
                  : "border-sand text-charcoal/70 hover:border-moss"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] rounded-2xl bg-sand animate-pulse" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="text-center py-16 border border-sand rounded-2xl">
          <p className="font-display text-lg mb-1">Couldn't load products</p>
          <p className="text-sm text-charcoal/60">
            Check that the backend server is running and reachable.
          </p>
        </div>
      )}

      {status === "success" && products.length === 0 && (
        <div className="text-center py-16 border border-sand rounded-2xl">
          <p className="font-display text-lg mb-1">No products match that</p>
          <p className="text-sm text-charcoal/60">Try a different search or step.</p>
        </div>
      )}

      {status === "success" && products.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
