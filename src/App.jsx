import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Collections from "./pages/Collections";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSummary from "./pages/OrderSummary";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Login protection
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/" replace />;
}

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          localStorage.getItem("token")
            ? <Navigate to="/home" replace />
            : <Login />
        }
      />

      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <>
              <Navbar cartCount={cart.length} />
              <Home />
              <Footer />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/collections"
        element={
          <ProtectedRoute>
            <>
              <Navbar cartCount={cart.length} />
              <Collections addToCart={addToCart} />
              <Footer />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <>
              <Navbar cartCount={cart.length} />
              <Cart cart={cart} setCart={setCart} />
              <Footer />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <>
              <Navbar cartCount={cart.length} />
              <Checkout cart={cart} />
              <Footer />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/order-summary"
        element={
          <ProtectedRoute>
            <>
              <Navbar cartCount={cart.length} />
              <OrderSummary cart={cart} />
              <Footer />
            </>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;