import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { INITIAL_PRODUCTS, CATEGORIES } from "../utils/mockProducts";
import QuickViewModal from "./QuickViewModal";

export default function Products({ cart, setCart, addToast, searchQuery, setSearchQuery }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [deleteModalId, setDeleteModalId] = useState(null);

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlist(savedWishlist);
    } catch {
      setWishlist([]);
    }
  }, []);

  // Fetch products with fallback
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch("http://localhost:5000/sleeping/sleepingproduct")
      .then((res) => {
        if (!res.ok) throw new Error("Network response error");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          if (Array.isArray(data) && data.length > 0) {
            // Merge with mock details if backend only returned name & description
            const enriched = data.map((item, index) => {
              const fallback = INITIAL_PRODUCTS[index % INITIAL_PRODUCTS.length];
              return {
                ...fallback,
                ...item,
                price: item.price || fallback.price,
                originalPrice: item.originalPrice || fallback.originalPrice,
                image: item.image || fallback.image,
                category: item.category || fallback.category,
                rating: item.rating || fallback.rating,
                reviewsCount: item.reviewsCount || fallback.reviewsCount,
              };
            });
            setProducts(enriched);
          } else {
            setProducts(INITIAL_PRODUCTS);
          }
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn("Backend not reachable, using local catalog:", err.message);
        if (isMounted) {
          setProducts(INITIAL_PRODUCTS);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Add to cart with feedback
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    if (addToast) {
      addToast({
        title: "Added to Cart!",
        message: `${product.name.slice(0, 30)}... was added to your bag.`,
        type: "success",
      });
    }
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    let updated;
    const isSaved = wishlist.includes(productId);
    if (isSaved) {
      updated = wishlist.filter((id) => id !== productId);
      if (addToast) addToast({ title: "Removed from Wishlist", type: "info" });
    } else {
      updated = [...wishlist, productId];
      if (addToast) addToast({ title: "Saved to Wishlist", type: "success" });
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // Delete product with modal confirmation
  const confirmDeleteProduct = async () => {
    if (!deleteModalId) return;
    const id = deleteModalId;
    setDeleteModalId(null);

    try {
      await fetch(`http://localhost:5000/sleeping/deleteProduct/${id}`, {
        method: "DELETE",
      });
    } catch (e) {
      console.warn("Backend delete skipped:", e.message);
    }

    setProducts((prev) => prev.filter((p) => p._id !== id));
    if (addToast) {
      addToast({
        title: "Product Deleted",
        message: "The product was successfully removed from store.",
        type: "warning",
      });
    }
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => (p.category || "").toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search query filter
    if (searchQuery && searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          (p.name || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.18),transparent_50%)] pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 border border-indigo-400/30 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>New Season Showcase 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Crafted for Comfort, <br />
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Engineered for Elegance.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
            Immerse yourself in our premium collection of noise-canceling acoustics, smart wearables, and artisan lifestyle accessories designed to elevate your everyday routines.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#store-grid"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3.5 rounded-2xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all flex items-center space-x-2 text-sm"
            >
              <span>Explore Collection</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <Link
              to="/addproduct"
              className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3.5 rounded-2xl border border-white/20 transition-all text-sm backdrop-blur-xs flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>List New Product</span>
            </Link>
          </div>

          {/* Trust stats pill row */}
          <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-lg">
            <div>
              <p className="text-2xl font-black text-white">50k+</p>
              <p className="text-xs text-slate-400 font-medium">Happy Shoppers</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">4.9 ★</p>
              <p className="text-xs text-slate-400 font-medium">Customer Rating</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">100%</p>
              <p className="text-xs text-slate-400 font-medium">Authentic Gear</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Discovery Filter Bar */}
      <section id="store-grid" className="space-y-6 pt-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Products
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredProducts.length} of {products.length} products available
            </p>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Sort By:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl px-3.5 py-2.5 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 shadow-xs cursor-pointer"
            >
              <option value="featured">Featured / Best Match</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Product Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-xs ${
                  isSelected
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/20 scale-102"
                    : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Active Search Badge */}
        {searchQuery && (
          <div className="flex items-center space-x-2 bg-indigo-50 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs text-indigo-700 font-medium">
            <span>Filtering by query: <strong>"{searchQuery}"</strong></span>
            <button
              onClick={() => setSearchQuery && setSearchQuery("")}
              className="hover:text-indigo-900 font-bold ml-2 underline"
            >
              Clear
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-4 animate-pulse">
                <div className="w-full aspect-square bg-slate-100 rounded-2xl" />
                <div className="h-4 bg-slate-100 rounded w-3/4" />
                <div className="h-4 bg-slate-100 rounded w-1/2" />
                <div className="h-10 bg-slate-100 rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-sm space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-500 mx-auto flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800">No matching products found</h3>
            <p className="text-sm text-slate-500">
              Try adjusting your category filter or search keywords to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                if (setSearchQuery) setSearchQuery("");
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-xs transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {filteredProducts.map((p) => {
              const isWishlisted = wishlist.includes(p._id);
              const discount =
                p.originalPrice && p.originalPrice > p.price
                  ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                  : null;

              return (
                <div
                  key={p._id}
                  className="group bg-white rounded-3xl border border-slate-200/80 hover:border-indigo-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
                >
                  {/* Top Badges & Wishlist */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between pointer-events-none">
                    <div className="flex flex-col space-y-1">
                      {discount && (
                        <span className="bg-rose-500 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs">
                          {discount}% OFF
                        </span>
                      )}
                      {p.tag && (
                        <span className="bg-indigo-950/80 text-indigo-200 text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                          {p.tag}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleWishlist(p._id)}
                      className={`pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-400 hover:text-rose-500 shadow-md flex items-center justify-center transition-all ${
                        isWishlisted ? "text-rose-500 scale-105" : ""
                      }`}
                    >
                      <svg
                        className="w-5 h-5 transition-transform active:scale-125"
                        fill={isWishlisted ? "currentColor" : "none"}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Product Image with Quick View Hover Trigger */}
                  <div className="relative aspect-square overflow-hidden bg-slate-50 flex items-center justify-center p-6">
                    <img
                      src={
                        p.image ||
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80"
                      }
                      alt={p.name}
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80";
                      }}
                      className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500 ease-out"
                    />

                    {/* Quick View Button on Hover */}
                    <div className="absolute inset-x-4 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => setQuickViewProduct(p)}
                        className="w-full bg-white/95 hover:bg-white text-slate-800 text-xs font-bold py-2.5 rounded-xl shadow-lg backdrop-blur-xs flex items-center justify-center space-x-1.5 transition-transform"
                      >
                        <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Category & Rating */}
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-bold text-indigo-600 uppercase tracking-wider text-[11px]">
                          {p.category || "General"}
                        </span>
                        <div className="flex items-center space-x-1 text-slate-600 font-semibold">
                          <span className="text-amber-400">★</span>
                          <span>{p.rating || "4.8"}</span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <Link to={`/product/${p._id}`}>
                        <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 hover:text-indigo-600 transition-colors">
                          {p.name}
                        </h3>
                      </Link>

                      {/* Price Section */}
                      <div className="mt-3 flex items-baseline space-x-2">
                        <span className="text-xl font-extrabold text-slate-900">
                          ₹{Number(p.price || 0).toLocaleString()}
                        </span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <span className="text-xs text-slate-400 line-through">
                            ₹{Number(p.originalPrice).toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-5 mt-4 border-t border-slate-100 flex items-center space-x-2">
                      <button
                        onClick={() => handleAddToCart(p)}
                        className="flex-1 bg-slate-900 hover:bg-indigo-600 active:scale-98 text-white font-semibold text-xs py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span>Add to Cart</span>
                      </button>

                      <Link
                        to={`/product/${p._id}`}
                        title="View details"
                        className="p-2.5 bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-xl transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>

                      <button
                        onClick={() => setDeleteModalId(p._id)}
                        title="Delete product"
                        className="p-2.5 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalId && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 animate-scale-up space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-900">Remove Product?</h3>
              <p className="text-sm text-slate-500 mt-1">
                Are you sure you want to delete this product? This action will remove it from the store inventory.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setDeleteModalId(null)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteProduct}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
