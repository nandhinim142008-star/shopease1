
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <div className="logo-icon">T</div>
          <h2>Talkora</h2>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </nav>

        <a href="#welcome" className="nav-button">
          Get Started
        </a>
      </header>

      {/* Home Section */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tagline-label">
              ✦ CONNECT • COMMUNICATE • SHARE
            </span>

            <h1>
              Where Conversations
              <span> Come Alive.</span>
            </h1>

            <p className="hero-description">
              A place to connect and communicate.
              Share your thoughts, build connections,
              and make every conversation meaningful.
            </p>

            <div className="hero-buttons" id="welcome">
              <a href="#features" className="primary-button">
                Get Started <span>→</span>
              </a>

              <a href="#about" className="secondary-button">
                Learn More
              </a>
            </div>

            <div className="hero-note">
              <span>♥</span>
              Every connection starts with a conversation.
            </div>
          </div>

          <div className="hero-visual">
            <div className="circle circle-one"></div>
            <div className="circle circle-two"></div>

            <div className="chat-card">
              <div className="chat-card-header">
                <div className="chat-avatar">T</div>
                <div>
                  <h3>Talkora</h3>
                  <p>Your space to connect</p>
                </div>
                <span className="online-status"></span>
              </div>

              <div className="chat-content">
                <div className="message received">
                  Hey! Welcome to Talkora 🌸
                </div>

                <div className="message sent">
                  A new place to connect!
                </div>

                <div className="message received">
                  Let's make conversations meaningful.
                </div>
              </div>

              <div className="chat-input">
                <span>Write something...</span>
                <div>➤</div>
              </div>
            </div>

            <div className="floating-heart">♥</div>
            <div className="floating-star">✦</div>
          </div>
        </section>

        {/* About Section */}
        <section className="about-section" id="about">
          <span className="section-label">ABOUT TALKORA</span>
          <h2>More Than Just Conversations</h2>
          <p>
            Talkora is a simple and welcoming space designed
            to bring people together through communication.
            Connect with others and enjoy meaningful conversations.
          </p>
        </section>

        {/* Features Section */}
        <section className="features-section" id="features">
          <span className="section-label">WHAT WE OFFER</span>
          <h2>Connect Your Way</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">♡</div>
              <h3>Easy Connections</h3>
              <p>Enjoy a simple space to connect with people.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✉</div>
              <h3>Meaningful Chats</h3>
              <p>Make every conversation special and memorable.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Simple Experience</h3>
              <p>Enjoy a clean and friendly communication space.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <h2>Talkora</h2>
        <p>Where Conversations Come Alive.</p>
        <span>© 2026 Talkora. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
