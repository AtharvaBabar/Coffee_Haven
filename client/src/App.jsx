import { Coffee, ArrowRight, Menu } from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Main navigation */}
      <header className="navbar">
        <a href="/" className="brand">
          <Coffee size={27} strokeWidth={1.7} />
          <span>Coffee Haven</span>
        </a>

        <nav className="nav-links">
          <a href="/" className="active">
            Home
          </a>
          <a href="/menu">Menu</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </nav>

        <a href="/menu" className="nav-cta">
          Explore Menu <ArrowRight size={16} />
        </a>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={25} />
        </button>
      </header>

      {/* Initial homepage hero section */}
      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">YOUR DAILY DOSE OF HAPPINESS</span>

            <h1>
              Every Cup Has
              <br />A <span>Story</span> To Tell.
            </h1>

            <p>
              Discover the art of exceptional coffee. Carefully selected beans,
              handcrafted flavours, and moments worth slowing down for.
            </p>

            <div className="hero-actions">
              <a href="/menu" className="primary-btn">
                Discover Our Menu <ArrowRight size={18} />
              </a>

              <a href="/about" className="secondary-btn">
                Our Story
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line"></span>
              <span>BREWED WITH PASSION. SERVED WITH LOVE.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <img
                src="/images/hero-coffee.jpg"
                alt="Freshly prepared cappuccino with latte art"
                className="hero-image"
              />

              <div className="image-overlay">
                <span>THE PERFECT COFFEE MOMENT</span>
              </div>
            </div>

            <div className="image-caption">
              <span>01 / THE ART OF COFFEE</span>
              <span>EST. WITH LOVE</span>
            </div>
          </div>
        </section>

        {/* Featured coffee collection */}
        <section className="featured-section">
          <div className="section-heading">
            <span className="eyebrow">A TASTE OF COFFEE HAVEN</span>
            <h2>
              Made With Love. <span>Served With Passion.</span>
            </h2>
            <p>
              From timeless classics to delightful creations, discover something
              special in every cup.
            </p>
          </div>

          <div className="featured-grid">
            <article className="coffee-card">
              <div className="coffee-card-image coffee-one">
                <span className="coffee-tag">BESTSELLER</span>
              </div>
              <div className="coffee-card-info">
                <div>
                  <h3>Classic Cappuccino</h3>
                  <p>Rich espresso with smooth, velvety milk foam.</p>
                </div>
                <span className="coffee-price">₹180</span>
              </div>
            </article>

            <article className="coffee-card">
              <div className="coffee-card-image coffee-two">
                <span className="coffee-tag">CUSTOMER FAVOURITE</span>
              </div>
              <div className="coffee-card-info">
                <div>
                  <h3>Iced Caramel Latte</h3>
                  <p>Chilled espresso with milk and caramel sweetness.</p>
                </div>
                <span className="coffee-price">₹220</span>
              </div>
            </article>

            <article className="coffee-card">
              <div className="coffee-card-image coffee-three">
                <span className="coffee-tag">COFFEE CLASSIC</span>
              </div>
              <div className="coffee-card-info">
                <div>
                  <h3>Signature Espresso</h3>
                  <p>Bold, aromatic coffee with a rich finish.</p>
                </div>
                <span className="coffee-price">₹140</span>
              </div>
            </article>
          </div>

          <div className="featured-footer">
            <a href="/menu" className="primary-btn">
              Explore Full Menu <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* Our story section */}
        <section className="story-section">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000"
              alt="Warm and welcoming coffee shop interior"
            />
            <div className="story-image-label">
              <Coffee size={22} />
              <span>A PLACE TO SLOW DOWN</span>
            </div>
          </div>

          <div className="story-content">
            <span className="eyebrow">OUR STORY</span>

            <h2>
              Not Just Coffee.
              <br />A Little <span>Happiness</span>
              <br />
              In Every Cup.
            </h2>

            <p>
              At Coffee Haven, we believe that great coffee is about more than
              just taste. It's about the moments, the conversations, and the
              little pauses that make life special.
            </p>

            <p>
              From carefully selected beans to every handcrafted cup, we put
              passion into everything we serve. Our goal is simple: to make
              every visit feel a little more special.
            </p>

            <a href="/about" className="story-link">
              Discover Our Story <ArrowRight size={17} />
            </a>

            <div className="story-highlights">
              <div>
                <strong>01</strong>
                <span>Quality Beans</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Crafted With Care</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Made With Passion</span>
              </div>
            </div>
          </div>
        </section>

        {/* Customer testimonials */}
        <section className="testimonials-section">
          <div className="section-heading">
            <span className="eyebrow">KIND WORDS, WARM MOMENTS</span>
            <h2>
              Good Coffee. <span>Happy People.</span>
            </h2>
            <p>
              Don't just take our word for it. Here's what our coffee-loving
              community has to say.
            </p>
          </div>

          <div className="testimonials-grid">
            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "A beautiful little escape from the everyday rush. The coffee is
                amazing, and the atmosphere makes you want to stay a little
                longer."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div>
                  <h4>Alex Morgan</h4>
                  <span>Coffee Enthusiast</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card featured-testimonial">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "Their cappuccino is easily one of my favourites. You can really
                feel the care that goes into every cup. Definitely coming back!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div>
                  <h4>Sarah Williams</h4>
                  <span>Regular Customer</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "Great coffee, lovely people and such a welcoming atmosphere.
                It's become my favourite place to unwind and recharge."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">J</div>
                <div>
                  <h4>James Wilson</h4>
                  <span>Happy Customer</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Promotional banner */}
        <section className="promo-section">
          <div className="promo-content">
            <span className="eyebrow">YOUR NEXT FAVOURITE CUP AWAITS</span>

            <h2>
              Life Happens.
              <br />
              Coffee <span>Helps.</span>
            </h2>

            <p>
              Take a moment for yourself. Discover your next favourite coffee at
              Coffee Haven.
            </p>

            <a href="/menu" className="promo-btn">
              Find Your Perfect Cup <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* Website footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="brand">
              <Coffee size={27} />
              <span>Coffee Haven</span>
            </a>

            <p>
              Brewing happiness, one cup at a time. Good coffee, warm moments
              and memories worth making.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="/">Home</a>
            <a href="/menu">Our Menu</a>
            <a href="/about">Our Story</a>
            <a href="/contact">Contact Us</a>
          </div>

          <div className="footer-links">
            <h4>Get In Touch</h4>
            <a href="mailto:hello@coffeehaven.example">
              hello@coffeehaven.example
            </a>
            <span>Monday – Sunday</span>
            <span>9:00 AM – 10:00 PM</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Coffee Haven. All rights reserved.</p>
          <span>Made with love and a little coffee.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
