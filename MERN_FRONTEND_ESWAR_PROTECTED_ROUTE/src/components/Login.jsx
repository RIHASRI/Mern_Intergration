import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ addToast }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    if (!email) return;

    localStorage.setItem("user", email);
    if (addToast) {
      addToast({
        title: isRegister ? "Account Created!" : "Welcome Back!",
        message: `Signed in as ${email}`,
        type: "success",
      });
    }
    navigate("/");
  };

  const handleDemoLogin = (demoEmail) => {
    setEmail(demoEmail);
    localStorage.setItem("user", demoEmail);
    if (addToast) {
      addToast({
        title: "Demo Signed In",
        message: `Welcome, ${demoEmail}`,
        type: "success",
      });
    }
    navigate("/");
  };

  return (
    <div className="max-w-4xl mx-auto my-6 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Side: Brand Story & Perks */}
        <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.25),transparent_60%)] pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/30">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-tight">
                Luxe<span className="text-indigo-400">Cart</span>
              </span>
            </div>

            <div className="space-y-3 pt-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                Welcome to your premium lifestyle experience.
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Unlock exclusive member perks, track your priority dispatches, and access curated seasonal product drops.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 space-y-3 border-t border-slate-800">
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</span>
              <span>Express delivery on all verified member orders</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</span>
              <span>30-day no-questions-asked refund policy</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">✓</span>
              <span>256-bit encrypted checkout & protected routes</span>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Tabs */}
            <div className="flex rounded-2xl bg-slate-100 p-1 mb-8">
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  !isRegister ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  isRegister ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {isRegister && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={isRegister}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="alex.rivera@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md mt-2"
              >
                {isRegister ? "Create Account & Continue" : "Sign In to Account"}
              </button>
            </form>

            {/* Quick Demo Sign-in Pills */}
            <div className="pt-6 mt-6 border-t border-slate-100 space-y-2">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
                One-Click Quick Test Login
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin("alex.shopper@luxecart.com")}
                  className="bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 border border-slate-200 text-xs font-semibold py-2 px-3 rounded-xl transition-colors"
                >
                  ⚡ Alex (Shopper)
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin("admin@luxecart.com")}
                  className="bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 border border-slate-200 text-xs font-semibold py-2 px-3 rounded-xl transition-colors"
                >
                  👑 Admin Store
                </button>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 text-center mt-6">
            By proceeding, you agree to our Terms of Service & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
