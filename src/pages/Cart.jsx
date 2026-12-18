
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <section className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <Link to="/collections" className="main-btn">
            Explore Abayas
          </Link>
        </div>

      ) : (

        <>

          {cart.map((item, index) => (

            <div className="cart-item" key={index}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Rs. {item.price.toLocaleString("en-PK")}</p>

                <button onClick={() => removeItem(index)}>
                  Remove
                </button>
              </div>

            </div>

          ))}

          <h2>
            Total: Rs. {total.toLocaleString("en-PK")}
          </h2>

          <Link to="/checkout" className="main-btn">
            PROCEED TO CHECKOUT
          </Link>

        </>

      )}

    </section>
  );
}

export default Cart;
