export default function OurVibe() {
  return (
    <section className="section vibe">
      <h2 className="section-title">OUR VIBE !!</h2>
      <a href="#" className="btn btn-outline" onClick={(e) => e.preventDefault()}>
        SHOP NOW
      </a>

      <div className="vibe-cards">
        <div
          className="vibe-card"
          style={{ backgroundImage: `url(https://picsum.photos/seed/vibe1/600/800)` }}
        />
        <div
          className="vibe-card"
          style={{ backgroundImage: `url(https://picsum.photos/seed/vibe2/600/800)` }}
        />
      </div>

      <div className="vibe-stats">
        <div className="vibe-stat">
          <div className="icon">💖</div>
          <div className="num">5000+</div>
          <div className="label">customer reviews</div>
        </div>
        <div className="vibe-stat">
          <div className="icon">👯‍♀️</div>
          <div className="num">15k+</div>
          <div className="label">followers on Instagram</div>
        </div>
        <div className="vibe-stat">
          <div className="icon">📦</div>
          <div className="num">100+</div>
          <div className="label">orders per day</div>
        </div>
      </div>
    </section>
  );
}
