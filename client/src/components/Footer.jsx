import { Link } from 'react-router-dom';

export default function Footer() {
  const onSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    alert('Thanks for subscribing! 💖');
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="brand">Starry Beads</div>

        <div className="footer-links">
          <Link to="/shop">Shop All</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="newsletter">
          <h4>SIGN UP TO OUR NEWSLETTER</h4>
          <form onSubmit={onSubmit}>
            <input type="email" placeholder="email@example.com" required />
            <button className="btn btn-primary btn-block" type="submit">SUBSCRIBE</button>
          </form>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} Starry Beads. All sparkles reserved. ✨
        </div>
      </div>
    </footer>
  );
}
