import { Link } from "react-router-dom";

// cartItems and removeFromCart come from lifted state in App
function Cart({ cartItems, removeFromCart }) {
  // Calculate total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2 className="page-title">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-msg">
          Your cart is empty.{" "}
          <Link to="/products" className="link">
            Browse products
          </Link>
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-info">
                  <span className="cart-name">{item.name}</span>
                  <span className="cart-qty">x{item.quantity}</span>
                </div>
                <div className="cart-right">
                  <span className="cart-price">
                    ${item.price * item.quantity}
                  </span>
                  <button
                    className="btn-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Total row */}
          <div className="cart-total">
            <span>Total</span>
            <span>${total}</span>
          </div>

          {/* Go to checkout */}
          <Link to="/checkout" className="btn-primary">
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
