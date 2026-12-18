import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">

       
        <div className="hero-content">
          <p>WELCOME TO HAYA MODEST WEAR</p>

          <h1>Elegance That Speaks Modesty</h1>

          <p>
            Discover timeless abayas crafted
            for grace, beauty and comfort.
          </p>

          <Link to="/collections" className="main-btn">
            EXPLORE COLLECTION
          </Link>
        </div>

      </section>

      <section className="about">
        <p>OUR STORY</p>

        <h2>Beauty in Modesty</h2>

        <p>
          At Haya Modest Wear, we believe modesty
          is more than a style — it's a statement
          of elegance.
          Our collection brings together comfort,
          beauty and timeless designs.
        </p>

        <Link to="/collections" className="main-btn">
          DISCOVER MORE
        </Link>
      </section>
    </div>
  );
}

export default Home;