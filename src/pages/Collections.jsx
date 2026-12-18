
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Collections({ addToCart }) {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/products/"
        );

        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <section className="collections">

      <div className="section-heading">
        <p>OUR EXCLUSIVE DESIGNS</p>
        <h1>Our Collections</h1>
        <p>Discover elegance in every detail.</p>
      </div>

      <div className="product-grid">

        {products.map((product) => (

          <div className="product-card" key={product._id}>

            <img
              src={product.image}
              alt={product.name}
            />

            <div className="product-info">

              <h3>{product.name}</h3>

              <p>
                Rs. {Number(product.price).toLocaleString("en-PK")}
              </p>

              <button
                onClick={() => handleAddToCart(product)}
              >
                ADD TO CART
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Collections;
