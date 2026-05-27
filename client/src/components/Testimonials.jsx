const reviews = [
  {
    text: 'thori late thi but products were soooo pretty and cute. love it!',
    who: 'NAIMA',
  },
  {
    text: "First time order! I'm already in love, everything looks so pretty and girly.",
    who: 'AROOSA',
  },
  {
    text: 'Packaging was a whole vibe ✨ definitely ordering again!',
    who: 'ZARA',
  },
  {
    text: 'My bestie loved her gift box — these guys nailed it!',
    who: 'HIRA',
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <h2 className="section-title">OUR HAPPY CUSTOMERS 💕</h2>
      <div className="testimonials">
        {reviews.map((r, i) => (
          <div className="testimonial" key={i}>
            <div className="stars">★★★★★</div>
            <p>"{r.text}"</p>
            <div className="who">— {r.who}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
