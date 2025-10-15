// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import CartPanel from "./components/CartPanel";

import OnePage from "./components/onepage";
import About from "./components/about";
import Store from "./components/store";
import ProductDetail from "./components/productdetail";
import Sales from "./components/sales";
import Contact from "./components/contactus";

import { itemKey } from "./lib/util";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product, qty = 1, size = "50ml") => {
    const key = itemKey(product, size);
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, id: product.id, name: product.name, price: product.price, size, qty, img: product.img }];
    });
  };

  const inc = (key) => setCart((p) => p.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)));
  const dec = (key) => setCart((p) => p.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty - 1) } : i)));
  const removeItem = (key) => setCart((p) => p.filter((i) => i.key !== key));

  const canBuy = cart.length > 0;

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Nav cartCount={cart.length} onOpenCart={() => setCartOpen(true)} />
        <main className="main">
          <Routes>
            <Route path="/" element={<OnePage onAdd={addToCart} onOpenCart={() => setCartOpen(true)} canBuy={canBuy} />} />
            <Route path="/about" element={<About />} />
            <Route path="/store" element={<Store onAdd={addToCart} onOpenCart={() => setCartOpen(true)} canBuy={canBuy} />} />
            <Route path="/store/:id" element={<ProductDetail onAdd={addToCart} onOpenCart={() => setCartOpen(true)} canBuy={canBuy} />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <CartPanel
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onInc={inc}
          onDec={dec}
          onRemove={removeItem}
        />
      </div>
    </BrowserRouter>
  );
}
