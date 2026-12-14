import { Coffee } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <Coffee size={27} />
            <span>Coffee Haven</span>
          </Link>

          <p>
            Brewing happiness, one cup at a time. Good coffee, warm moments and
            memories worth making.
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
          <Link to="/">Home</Link>
          <Link to="/menu">Our Menu</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact Us</Link>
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
  );
}

export default Footer;
