import { Link } from "react-router-dom";

// Navbar receives cartCount to show how many items are in cart
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <span className="nav-brand">🛍️ ShopApp</span>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          Cart
          {/* Show badge only when cart has items */}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
