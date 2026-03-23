// Static product list
const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 49 },
  { id: 2, name: "Mechanical Keyboard", price: 89 },
  { id: 3, name: "USB-C Hub",           price: 35 },
  { id: 4, name: "Webcam HD",           price: 65 },
  { id: 5, name: "Monitor Stand",       price: 28 },
  { id: 6, name: "Desk Lamp LED",       price: 55 },
];

// addToCart is passed down from App (lifted state)
function Products({ addToCart }) {
  return (
    <div>
      <h2 className="page-title">Products</h2>
      <div className="cards-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="card">
            {/* Image placeholder */}
            <div className="card-img">{product.name.charAt(0)}</div>
            <div className="card-body">
              <h3 className="card-name">{product.name}</h3>
              <p className="card-price">${product.price}</p>
              <button
                className="btn-add"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
