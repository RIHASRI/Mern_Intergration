import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { INITIAL_PRODUCTS } from "../utils/mockProducts";

export default function Product({ setCart, addToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // New review state
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "Aditi Sharma",
      rating: 5,
      date: "3 days ago",
      comment: "Exceptional build quality and crystal clear sound. Arrived in just 2 days. Highly recommended!",
    },
    {
      id: 2,
      author: "Rahul Varma",
      rating: 4.8,
      date: "1 week ago",
      comment: "Super premium feel. Battery life easily exceeded my expectations. Worth every rupee.",
    },
  ]);
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewComment, setNewReviewComment] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch("http://localhost:5000/sleeping/sleepingproduct")
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((allProducts) => {
        if (isMounted) {
          let found = allProducts.find((p) => p._id === id);
          if (!found) {
            found = INITIAL_PRODUCTS.find((p) => p._id === id);
          }
          if (found) {
            // merge with mock if needed
            const fallback = INITIAL_PRODUCTS.find((p) => p._id === id) || INITIAL_PRODUCTS[0];
            setProduct({
              ...fallback,
              ...found,
              price: found.price || fallback.price,
              originalPrice: found.originalPrice || fallback.originalPrice,
              image: found.image || fallback.image,
            });
            setSelectedImage(found.image || fallback.image);
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          const found = INITIAL_PRODUCTS.find((p) => p._id === id) || INITIAL_PRODUCTS[0];
          setProduct(found);
          setSelectedImage(found.image);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!product || !setCart) return;
    for (let i = 0; i < quantity; i++) {
      setCart((prev) => [...prev, product]);
    }
    if (addToast) {
      addToast({
        title: "Added to Cart!",
        message: `${quantity}x ${product.name} added to your bag.`,
        type: "success",
      });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate(`/buynow/${product._id}`);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;

    const newRev = {
      id: Date.now(),
      author: newReviewAuthor,
      rating: Number(newReviewRating),
      date: "Just now",
      comment: newReviewComment,
    };
    setReviews([newRev, ...reviews]);
    setNewReviewAuthor("");
    setNewReviewComment("");
    if (addToast) addToast({ title: "Review Submitted!", message: "Thank you for sharing your feedback." });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-12 animate-pulse space-y-8">
        <div className="h-6 w-48 bg-slate-200 rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-slate-200 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded-lg w-3/4" />
            <div className="h-6 bg-slate-200 rounded-lg w-1/4" />
            <div className="h-24 bg-slate-200 rounded-lg" />
            <div className="h-12 bg-slate-200 rounded-xl w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-slate-500 text-sm">The item you are searching for might have been moved or removed.</p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
        <Link to="/" className="hover:text-slate-800 transition-colors">Store</Link>
        <span>/</span>
        <span className="text-indigo-600">{product.category || "Products"}</span>
        <span>/</span>
        <span className="text-slate-700 truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Left: Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden flex items-center justify-center p-8">
            {discountPercent && (
              <span className="absolute top-5 left-5 bg-rose-500 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow-md z-10">
                {discountPercent}% OFF
              </span>
            )}
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-400 hover:text-rose-500 shadow-md flex items-center justify-center transition-all"
            >
              <svg
                className={`w-6 h-6 transition-transform active:scale-125 ${isWishlisted ? "text-rose-500 fill-current" : ""}`}
                fill={isWishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            <img
              src={selectedImage || product.image}
              alt={product.name}
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80";
              }}
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Feature Badges under image */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs text-center">
              <span className="text-xl">🚚</span>
              <p className="text-[11px] font-bold text-slate-800 mt-1">Free Shipping</p>
              <p className="text-[10px] text-slate-400">Over ₹999</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs text-center">
              <span className="text-xl">🛡️</span>
              <p className="text-[11px] font-bold text-slate-800 mt-1">1 Yr Warranty</p>
              <p className="text-[10px] text-slate-400">Authentic Gear</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs text-center">
              <span className="text-xl">🔄</span>
              <p className="text-[11px] font-bold text-slate-800 mt-1">30-Day Returns</p>
              <p className="text-[10px] text-slate-400">Quick Refund</p>
            </div>
          </div>
        </div>

        {/* Right: Product Buy Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">
              <span className="bg-indigo-50 px-2.5 py-1 rounded-full">{product.category || "Audio & Electronics"}</span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">In Stock & Ready to Ship</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Ratings Summary */}
            <div className="flex items-center space-x-3 mt-3">
              <div className="flex text-amber-400 text-sm">
                {"★".repeat(Math.round(product.rating || 5))}
                {"☆".repeat(5 - Math.round(product.rating || 5))}
              </div>
              <span className="text-xs font-bold text-slate-700">
                {product.rating || "4.9"} ({product.reviewsCount || "84"} customer reviews)
              </span>
            </div>

            {/* Price display */}
            <div className="mt-5 flex items-baseline space-x-3">
              <span className="text-4xl font-black text-slate-900">
                ₹{Number(product.price).toLocaleString()}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    ₹{Number(product.originalPrice).toLocaleString()}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Save ₹{(product.originalPrice - product.price).toLocaleString()}
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">Inclusive of all taxes & duties</p>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-5">
            {product.description}
          </p>

          {/* Quantity and Actions */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 font-bold transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-md hover:shadow-indigo-500/25 flex items-center justify-center space-x-2"
              >
                <span>Instant Checkout</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Secure Trust Stamp */}
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-center space-x-2 text-xs font-semibold text-slate-600">
            <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
            </svg>
            <span>Guaranteed Safe & Secure Checkout with SSL encryption</span>
          </div>
        </div>
      </div>

      {/* Tabs & Customer Reviews */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-6 py-4 text-sm font-bold border-b-2 transition-colors ${
              activeTab === "description"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Product Overview
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-6 py-4 text-sm font-bold border-b-2 transition-colors ${
              activeTab === "reviews"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === "description" ? (
            <div className="space-y-4 max-w-3xl">
              <h3 className="text-lg font-bold text-slate-900">Highlights & Specifications</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 uppercase">Product Category</p>
                  <p className="text-sm font-bold text-slate-800 mt-1">{product.category || "Electronics"}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 uppercase">Availability Status</p>
                  <p className="text-sm font-bold text-emerald-600 mt-1">In Stock (Dispatches in 24 hours)</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 max-w-3xl">
              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                          {r.author.charAt(0)}
                        </div>
                        <span className="font-bold text-sm text-slate-800">{r.author}</span>
                      </div>
                      <span className="text-xs text-slate-400">{r.date}</span>
                    </div>
                    <div className="flex text-amber-400 text-xs">
                      {"★".repeat(r.rating)}
                      {"☆".repeat(5 - r.rating)}
                    </div>
                    <p className="text-slate-600 text-xs leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>

              {/* Add a Review Form */}
              <div className="pt-6 border-t border-slate-200">
                <h4 className="text-base font-bold text-slate-900 mb-4">Write a Verified Review</h4>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rating</label>
                      <select
                        value={newReviewRating}
                        onChange={(e) => setNewReviewRating(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-semibold"
                      >
                        <option value="5">★★★★★ (5/5 Exceptional)</option>
                        <option value="4">★★★★☆ (4/5 Great)</option>
                        <option value="3">★★★☆☆ (3/5 Average)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Review Comments</label>
                    <textarea
                      rows={3}
                      placeholder="Share your thoughts on the quality, packaging, and performance..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-colors shadow-xs"
                  >
                    Post Review
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
