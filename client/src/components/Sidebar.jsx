import { useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  'Beaded bags',
  'Gift boxes',
  'Bracelets',
  'Anklets',
  'Chains',
  'Beaded keychains',
];

export default function Sidebar({ open, onClose }) {
  const [shopOpen, setShopOpen] = useState(true);

  return (
    <>
      <div
        className={`sidebar-backdrop ${open ? 'open' : ''}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-header">
          <span className="brand-font" style={{ fontSize: 24 }}>Starry Beads</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close menu">✕</button>
        </div>
        <nav>
          <Link to="/" onClick={onClose}>HOME</Link>
          <div className="accordion">
            <button onClick={() => setShopOpen((v) => !v)}>
              SHOP ALL <span>{shopOpen ? '▴' : '▾'}</span>
            </button>
            {shopOpen && (
              <div className="sub">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c}
                    to={`/shop/${encodeURIComponent(c)}`}
                    onClick={onClose}
                  >
                    {c}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/shop" onClick={onClose}>EXPLORE</Link>
          <Link to="/contact" onClick={onClose}>CONTACT US</Link>
          <Link to="/about" onClick={onClose}>ABOUT US</Link>
          <Link to="/login" onClick={onClose}>Log in</Link>
          <Link to="/register" onClick={onClose}>Create account</Link>
        </nav>
      </aside>
    </>
  );
}
