import './App.css'

function App() {
  return (
    <div>
      <nav>
        <h2>ShopEase</h2>
        <div>
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart</a>
          <a href="#login">Login</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at great prices.</p>
        <button>Shop Now</button>
      </section>

      <section id="products" className="products">
        <h2>Featured Products</h2>

        <div className="product-list">
          <div className="product-card">
            <div className="product-image">👕</div>
            <h3>Casual T-Shirt</h3>
            <p>₹499</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">🎒</div>
            <h3>Travel Backpack</h3>
            <p>₹899</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">⌚</div>
            <h3>Smart Watch</h3>
            <p>₹1,499</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App