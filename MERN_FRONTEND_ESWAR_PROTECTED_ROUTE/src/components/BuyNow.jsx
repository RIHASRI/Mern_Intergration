import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { INITIAL_PRODUCTS } from "../utils/mockProducts";

export default function BuyNow({ addToast }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState({
    fullName: "Alex Rivera",
    email: localStorage.getItem("user") || "alex.rivera@example.com",
    address: "742 Evergreen Terrace",
    city: "Bengaluru",
    pincode: "560001",
    phone: "+91 98765 43210",
  });

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch("http://localhost:5000/sleeping/sleepingproduct")
      .then((res) => res.json())
      .then((allProducts) => {
        if (isMounted) {
          let found = allProducts.find((p) => p._id === id);
          if (!found) {
            found = INITIAL_PRODUCTS.find((p) => p._id === id);
          }
          const fallback = INITIAL_PRODUCTS[0];
          setProduct(found || fallback);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          const found = INITIAL_PRODUCTS.find((p) => p._id === id) || INITIAL_PRODUCTS[0];
          setProduct(found);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const generatedId = "LX-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setOrderPlaced(true);
    if (addToast) {
      addToast({
        title: "Order Placed Successfully!",
        message: `Your order #${generatedId} is on the way.`,
        type: "success",
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center animate-pulse space-y-4">
        <div className="h-10 bg-slate-200 rounded-xl w-1/2 mx-auto" />
        <div className="h-64 bg-slate-200 rounded-3xl" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {!orderPlaced ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form & Payment Selection */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <span>Step 2 of 2</span>
                <span>•</span>
                <span>Checkout</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Shipping & Payment Details
              </h2>
            </div>

            <form onSubmit={handleConfirmOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Delivery Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Postal PIN Code
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
              </div>

              {/* Payment Option Selector */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "upi", name: "Instant UPI", icon: "⚡" },
                    { id: "card", name: "Credit / Debit", icon: "💳" },
                    { id: "cod", name: "Pay on Delivery", icon: "💵" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3.5 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                        paymentMethod === m.id
                          ? "border-indigo-600 bg-indigo-50/70 text-indigo-900 font-bold shadow-xs"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      <span className="text-xl">{m.icon}</span>
                      <span className="text-xs font-bold">{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-6 rounded-2xl text-base transition-all shadow-lg shadow-emerald-600/25 flex items-center justify-center space-x-2 mt-6"
              >
                <span>Complete Purchase (₹{Number(product.price).toLocaleString()})</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Summary Box */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 h-fit">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider pb-3 border-b border-slate-100">
              Selected Item
            </h3>

            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-2xl bg-slate-50 p-2 flex items-center justify-center flex-shrink-0 border border-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-800 line-clamp-2">{product.name}</h4>
                <p className="text-sm font-extrabold text-slate-900">
                  ₹{Number(product.price).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-emerald-600 font-bold">FREE Express</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Delivery</span>
                <span className="font-bold text-slate-800">2-3 Business Days</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Order Confirmed Screen */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-12 text-center space-y-6 animate-scale-up">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full">
              Payment Confirmed
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-3">
              Thank You for Your Order!
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              We've received your order and our logistics team is preparing your package.
            </p>
          </div>

          {/* Receipt card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 text-left space-y-4">
            <div className="flex justify-between items-center text-xs text-slate-500 pb-3 border-b border-slate-200">
              <span>Order ID: <strong className="text-slate-800">{orderId}</strong></span>
              <span>{new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
            </div>

            <div className="flex items-center space-x-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-14 h-14 rounded-xl object-contain bg-white p-1 border border-slate-200"
              />
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-800 line-clamp-1">{product.name}</p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                  ₹{Number(product.price).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 flex justify-between">
              <span>Delivering To:</span>
              <span className="font-semibold text-slate-800">{formData.fullName}, {formData.city} ({formData.pincode})</span>
            </div>
          </div>

          {/* Tracking Stepper */}
          <div className="pt-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Delivery Timeline</p>
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-semibold">
              <div className="space-y-1 text-emerald-600">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto" />
                <span>Placed</span>
              </div>
              <div className="space-y-1 text-indigo-600">
                <div className="w-3 h-3 rounded-full bg-indigo-500 mx-auto" />
                <span>Processing</span>
              </div>
              <div className="space-y-1 text-slate-400">
                <div className="w-3 h-3 rounded-full bg-slate-300 mx-auto" />
                <span>Shipped</span>
              </div>
              <div className="space-y-1 text-slate-400">
                <div className="w-3 h-3 rounded-full bg-slate-300 mx-auto" />
                <span>Delivered</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-2xl text-sm transition-all shadow-md"
            >
              Continue Exploring Products
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
