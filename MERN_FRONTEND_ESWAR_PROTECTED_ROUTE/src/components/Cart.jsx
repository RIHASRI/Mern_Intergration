import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Cart({ cart, setCart, addToast }) {
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");

  // Group cart items with quantity
  const groupedItems = cart.reduce((acc, item) => {
    const existing = acc.find((i) => i._id === item._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  // Update item quantity
  const updateQuantity = (itemId, change) => {
    if (change > 0) {
      const itemToAdd = cart.find((i) => i._id === itemId);
      if (itemToAdd) setCart([...cart, itemToAdd]);
    } else {
      const indexToRemove = cart.findIndex((i) => i._id === itemId);
      if (indexToRemove !== -1) {
        const newCart = [...cart];
        newCart.splice(indexToRemove, 1);
        setCart(newCart);
      }
    }
  };

  // Remove all instances of an item
  const removeAllOfItem = (itemId) => {
    const item = cart.find((i) => i._id === itemId);
    setCart(cart.filter((i) => i._id !== itemId));
    if (addToast && item) {
      addToast({
        title: "Removed from Cart",
        message: `${item.name.slice(0, 30)}... was removed from your bag.`,
        type: "warning",
      });
    }
  };

  const clearCart = () => {
    setCart([]);
    if (addToast) {
      addToast({ title: "Cart Cleared", type: "info" });
    }
  };

  // Pricing calculations
  const rawSubtotal = cart.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
  const discountAmount = rawSubtotal * (discountPercent / 100);
  const subtotalAfterDiscount = rawSubtotal - discountAmount;
  const shippingFee = rawSubtotal >= 999 || rawSubtotal === 0 ? 0 : 99;
  const grandTotal = Math.max(0, subtotalAfterDiscount + shippingFee);

  const applyPromo = (e) => {
    e.preventDefault();
    const clean = promoCode.trim().toUpperCase();
    if (clean === "LUXE20") {
      setDiscountPercent(20);
      setAppliedPromo("LUXE20 (20% OFF)");
      if (addToast) addToast({ title: "Coupon Applied!", message: "20% Discount unlocked.", type: "success" });
    } else if (clean === "SAVE10") {
      setDiscountPercent(10);
      setAppliedPromo("SAVE10 (10% OFF)");
      if (addToast) addToast({ title: "Coupon Applied!", message: "10% Discount unlocked.", type: "success" });
    } else {
      if (addToast) addToast({ title: "Invalid Code", message: "Try code LUXE20", type: "error" });
    }
    setPromoCode("");
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    navigate(`/buynow/${cart[0]._id}`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shopping Bag</h1>
          <p className="text-sm text-slate-500 mt-1">
            You have <strong className="text-slate-800">{cart.length}</strong> {cart.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline self-start sm:self-auto"
          >
            Clear All Items
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-sm space-y-5">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
            <p className="text-slate-500 text-sm mt-1">
              Looks like you haven't added anything to your cart yet. Explore our fresh arrivals and bestsellers!
            </p>
          </div>
          <Link
            to="/"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-2xl text-sm transition-all shadow-md shadow-indigo-500/20"
          >
            Start Shopping Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free Shipping Progress */}
            {rawSubtotal < 999 && (
              <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-2xl">
                <div className="flex justify-between text-xs font-bold text-indigo-900 mb-1.5">
                  <span>Add ₹{(999 - rawSubtotal).toLocaleString()} more for FREE Express Shipping!</span>
                  <span>{Math.round((rawSubtotal / 999) * 100)}%</span>
                </div>
                <div className="w-full bg-indigo-200/60 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (rawSubtotal / 999) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {groupedItems.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-5 transition-all hover:border-slate-300"
              >
                {/* Product Thumbnail */}
                <div className="w-24 h-24 rounded-2xl bg-slate-50 p-2 flex items-center justify-center flex-shrink-0 border border-slate-100">
                  <img
                    src={item.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80"}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 text-center sm:text-left space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                    {item.category || "Gear"}
                  </span>
                  <Link to={`/product/${item._id}`}>
                    <h3 className="font-bold text-slate-900 text-sm hover:text-indigo-600 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-base font-extrabold text-slate-900">
                    ₹{Number(item.price).toLocaleString()}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-3">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item._id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 font-bold"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeAllOfItem(item._id)}
                    title="Remove item"
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary Sidebar */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6 sticky top-28">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">
              Order Summary
            </h2>

            {/* Promo Code Input */}
            <form onSubmit={applyPromo} className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase">Promo Code</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="e.g. LUXE20"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-semibold outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <p className="text-xs text-emerald-600 font-bold flex items-center space-x-1">
                  <span>✓</span>
                  <span>{appliedPromo}</span>
                </p>
              )}
            </form>

            {/* Line Items */}
            <div className="space-y-3 text-sm border-t border-slate-100 pt-4">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-semibold text-slate-900">₹{rawSubtotal.toLocaleString()}</span>
              </div>

              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-slate-900">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase text-xs">FREE</span>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline">
                <span className="text-base font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-slate-900">
                  ₹{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-md hover:shadow-indigo-500/25 flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            {/* Security note */}
            <div className="text-center">
              <p className="text-[11px] text-slate-400">
                🔒 Guaranteed 256-Bit SSL Encrypted Checkout
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
