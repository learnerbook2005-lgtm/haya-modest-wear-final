import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const products = cart.map((item) => ({
      name: item.name,
      price: Number(item.price),
      quantity: 1
    }));

    const total = products.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8000/api/orders/place",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            customerName: customer.name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            products,
            total
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Order could not be placed");
        return;
      }

      localStorage.setItem(
        "customer",
        JSON.stringify(customer)
      );

      localStorage.setItem(
        "lastOrder",
        JSON.stringify(data.order)
      );

      alert("Order placed successfully!");
      navigate("/order-summary");

    } catch (error) {
      console.log("Order Error:", error);
      alert("Server connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="checkout-page">
      <div className="checkout-box">
        <p>COMPLETE YOUR ORDER</p>
        <h1>Checkout</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "PLACING ORDER..." : "PLACE ORDER"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Checkout;