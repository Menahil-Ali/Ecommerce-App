import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <h1 className="home-title">Welcome to ShopApp</h1>
      <p className="home-sub">Find the best products at the best prices.</p>
      <Link to="/products" className="btn-primary">
        Browse Products
      </Link>
    </div>
  );
}

export default Home;
