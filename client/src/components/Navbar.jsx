import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar({ onMenu }) {
  const { count } = useCart();

  return (
    <>
      <div className="announcement">
        Because You Deserve Pretty Things <span aria-hidden>✨</span>
      </div>
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <button className="icon-btn" aria-label="Open menu" onClick={onMenu}>
              ☰
            </button>
          </div>

          <Link to="/" className="nav-logo" style={{ justifyContent: 'center' }}>
            <div className="logo-circle">
              <span>
                Starry<br />Beads
              </span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">🔍</button>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              🛒
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
