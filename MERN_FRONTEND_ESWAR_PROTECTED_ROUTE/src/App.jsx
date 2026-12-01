import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Products from "./components/Products";
import Product from "./components/Product";
import Cart from "./components/Cart";
import BuyNow from "./components/BuyNow";
import Login from "./components/Login";
import AddProducts from "./components/AddProducts";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Toast helper
  const addToast = ({ title, message, type = "success" }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 3800);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      <div>
        <Navbar
          cartCount={cart.length}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Routes>
            <Route
              path="/"
              element={
                <Products
                  cart={cart}
                  setCart={setCart}
                  addToast={addToast}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              }
            />
            <Route
              path="/product/:id"
              element={<Product setCart={setCart} addToast={addToast} />}
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart cart={cart} setCart={setCart} addToast={addToast} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buynow/:id"
              element={
                <ProtectedRoute>
                  <BuyNow addToast={addToast} />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login addToast={addToast} />} />
            <Route path="/addproduct" element={<AddProducts addToast={addToast} />} />
          </Routes>
        </main>
      </div>

      <Footer
        onNewsletterSubscribe={(email) =>
          addToast({
            title: "Subscribed to VIP Drops!",
            message: `Check your inbox at ${email}`,
            type: "success",
          })
        }
      />

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
