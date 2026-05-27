import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <span className="sticker s1">🎀</span>
      <span className="sticker s2">🥤</span>
      <span className="sticker s3">💌</span>
      <span className="sticker s4">👛</span>

      <h1>
        Starry <span className="by">by</span> Beads
      </h1>
      <div className="tagline">Pretty Things ✨</div>
      <p className="sub">Just For You — handmade with love</p>
      <Link to="/shop" className="btn btn-primary">SHOP NOW</Link>
    </section>
  );
}
