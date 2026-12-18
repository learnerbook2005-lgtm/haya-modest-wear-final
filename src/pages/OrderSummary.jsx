
import { Link } from "react-router-dom";

function OrderSummary({ cart }) {

  const customer = JSON.parse(
    localStorage.getItem("customer") || "{}"
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <section className="summary-page">

      <div className="summary-box">

        <h1>HAYA</h1>
        <p>MODEST WEAR</p>

        <h2>Order Summary</h2>

        <p>Thank you for choosing Haya!</p>

        <div className="customer-details">
          <h3>Customer Details</h3>
          <p>Name: {customer.name}</p>
          <p>Email: {customer.email}</p>
          <p>Phone: {customer.phone}</p>
          <p>Address: {customer.address}</p>
        </div>

        <h3>Ordered Products</h3>

        {cart.map((item, index) => (
          <div className="summary-item" key={index}>
            <span>{item.name}</span>
            <span>Rs. {item.price.toLocaleString("en-PK")}</span>
          </div>
        ))}

        <h2>
          Total: Rs. {total.toLocaleString("en-PK")}
        </h2>

        <p>Thank you for shopping with Haya Modest Wear.</p>

        <Link to="/home" className="main-btn">
          BACK TO HOME
        </Link>

      </div>

    </section>
  );
}

export default OrderSummary;
