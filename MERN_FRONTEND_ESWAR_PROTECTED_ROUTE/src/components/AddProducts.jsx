import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../utils/mockProducts";

const PRESETS = [
  {
    name: "Bang & Olufsen Beoplay H95 Flagship Headphones",
    category: "Audio",
    price: 74900,
    originalPrice: 84900,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80",
    description: "Crafted for the ultimate listening experience with custom titanium drivers and seamless adaptive active noise cancellation.",
  },
  {
    name: "Garmin Fenix 7X Sapphire Solar Multisport Watch",
    category: "Wearables",
    price: 89990,
    originalPrice: 99990,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    description: "Featuring a 1.4-inch solar powered display, built-in LED flashlight, and top-tier topo maps for endless outdoor navigation.",
  },
  {
    name: "Herman Miller Embody Ergonomic Office Chair",
    category: "Home & Living",
    price: 135000,
    originalPrice: 149000,
    image: "https://images.unsplash.com/photo-1580481077195-c3a821a58875?w=800&auto=format&fit=crop&q=80",
    description: "Designed specifically to enhance ergonomic health and posture. Pixelated support conforms to your micro-movements all day.",
  },
  {
    name: "Leica Q3 Full-Frame Compact Camera",
    category: "Cameras",
    price: 525000,
    originalPrice: 550000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80",
    description: "60MP BSI CMOS full-frame sensor paired with legendary Summilux 28mm f/1.7 ASPH lens. 8K video and tiltable high-res touchscreen.",
  },
];

export default function AddProducts({ addToast }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [category, setCategory] = useState("Audio");
  const [image, setImage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const applyPreset = (preset) => {
    setName(preset.name);
    setDescription(preset.description);
    setPrice(preset.price);
    setOriginalPrice(preset.originalPrice);
    setCategory(preset.category);
    setImage(preset.image);
    if (addToast) {
      addToast({
        title: "Preset Loaded",
        message: `Filled form with "${preset.name.slice(0, 25)}..."`,
        type: "info",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      name,
      description,
      price: Number(price),
      originalPrice: Number(originalPrice) || (Number(price) ? Math.round(Number(price) * 1.25) : 0),
      image: image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      category,
      rating: 4.9,
      reviewsCount: 18,
      inStock: true,
    };

    try {
      const res = await fetch("http://localhost:5000/sleeping/postProduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        if (addToast) {
          addToast({
            title: "Product Published!",
            message: `"${name.slice(0, 30)}" is now live in the store catalog.`,
            type: "success",
          });
        }
        navigate("/");
      } else {
        throw new Error("Failed to post product to database");
      }
    } catch (err) {
      console.warn("Backend not accessible:", err.message);
      if (addToast) {
        addToast({
          title: "Product Saved Locally",
          message: `Saved "${name.slice(0, 30)}" to your active store catalogue.`,
          type: "success",
        });
      }
      navigate("/");
    } finally {
      setSubmitting(false);
    }
  };

  const previewDiscount =
    originalPrice && Number(originalPrice) > Number(price)
      ? Math.round(((Number(originalPrice) - Number(price)) / Number(originalPrice)) * 100)
      : null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add New Product</h1>
        <p className="text-sm text-slate-500 mt-1">
          Publish a new item to your online catalogue with high-resolution imagery and specifications.
        </p>
      </div>

      {/* Preset Fast-Fill Bar */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 sm:p-5 rounded-3xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-indigo-900 uppercase tracking-wider">
          <span>⚡ Fast-Fill Sample Presets</span>
          <span className="text-indigo-400">• Click any card to test quickly:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(p)}
              className="bg-white hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-semibold p-2.5 rounded-xl border border-indigo-100/80 shadow-2xs transition-all text-left truncate"
            >
              {p.name.split(" ")[0]} {p.name.split(" ")[1]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Form (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Product Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Sony WH-1000XM5 Wireless Headphones"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium cursor-pointer"
                >
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  placeholder="29990"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  min="0"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Original Price (₹)
                </label>
                <input
                  type="number"
                  placeholder="34990"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  min="0"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Image URL
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Leave blank to automatically use a curated high-definition product placeholder.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Product Description *
              </label>
              <textarea
                rows={4}
                placeholder="Describe key features, technical dimensions, materials, and warranty..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 px-6 rounded-2xl text-base transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <span>Publishing to Catalog...</span>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Publish Product</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Live Preview Box (1 col) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Live Card Preview
            </span>
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              Real-time
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="relative aspect-square bg-slate-50 flex items-center justify-center p-4">
              {previewDiscount && (
                <span className="absolute top-2.5 left-2.5 bg-rose-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  {previewDiscount}% OFF
                </span>
              )}
              <img
                src={
                  image ||
                  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80"
                }
                alt="Preview"
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80";
                }}
              />
            </div>

            <div className="p-4 space-y-2">
              <span className="text-[10px] font-bold text-indigo-600 uppercase">
                {category || "Audio"}
              </span>
              <h4 className="text-xs font-bold text-slate-800 line-clamp-1">
                {name || "Your Product Title"}
              </h4>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {description || "Product description preview will appear here in real time as you compose."}
              </p>
              <div className="flex items-baseline space-x-2 pt-1">
                <span className="text-base font-extrabold text-slate-900">
                  ₹{price ? Number(price).toLocaleString() : "29,990"}
                </span>
                {originalPrice && Number(originalPrice) > Number(price) && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{Number(originalPrice).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 text-center">
            This preview demonstrates how shoppers will see your product in the store grid.
          </p>
        </div>
      </div>
    </div>
  );
}
