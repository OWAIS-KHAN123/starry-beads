import { Link } from 'react-router-dom';

const items = [
  { name: 'Beaded bags', img: 'https://picsum.photos/seed/cat-bags/500/500' },
  { name: 'Gift boxes', img: 'https://picsum.photos/seed/cat-gifts/500/500' },
  { name: 'Bracelets', img: 'https://picsum.photos/seed/cat-bracelets/500/500' },
  { name: 'Anklets', img: 'https://picsum.photos/seed/cat-anklets/500/500' },
  { name: 'Chains', img: 'https://picsum.photos/seed/cat-chains/500/500' },
  { name: 'Beaded keychains', img: 'https://picsum.photos/seed/cat-keys/500/500' },
];

export default function CategoryGrid() {
  return (
    <section className="section">
      <h2 className="section-title">
        <span className="emoji">🌸</span> SHOP BY CATEGORY <span className="emoji">🌸</span>
      </h2>
      <p className="section-sub">Pick your favourite pretty thing</p>

      <div className="cat-grid">
        {items.map((c) => (
          <Link key={c.name} to={`/shop/${encodeURIComponent(c.name)}`} className="cat-card">
            <div className="img">
              <img src={c.img} alt={c.name} loading="lazy" />
            </div>
            <div className="label">{c.name}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
