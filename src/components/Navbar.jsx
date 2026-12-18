
import { Link, useNavigate } from "react-router-dom";

function Navbar({ cartCount }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar">

      <Link to="/home" className="logo">
        <span>HAYA</span>
        <small>MODEST WEAR</small>
      </Link>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/cart">
          <span className="nav-icon">🛒</span>
          Cart
        </Link>
        <button onClick={handleLogout} className="logout-btn">
          LOGOUT
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
