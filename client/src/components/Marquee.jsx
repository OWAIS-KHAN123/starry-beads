export default function Marquee() {
  const items = [
    'OUR NEW OBSESSION 💕',
    'PICK YOUR PRETTY 🎀',
    'HANDMADE WITH LOVE ✨',
    'FREE SHIPPING OVER RS 3000 📦',
  ];
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {doubled.map((t, i) => (
          <span key={i}>{t} •</span>
        ))}
      </div>
    </div>
  );
}
