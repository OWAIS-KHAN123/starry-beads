import { Link, useParams } from 'react-router-dom';

export default function OrderSuccess() {
  const { id } = useParams();
  return (
    <div className="container">
      <div className="success-card">
        <div className="check">🎀</div>
        <h2 className="brand-font" style={{ fontSize: 36, margin: 0 }}>Yay! Order placed</h2>
        <p className="muted">Your order ID: <strong>{id}</strong></p>
        <p>We'll send a confirmation email soon. Thank you for shopping with Starry Beads ✨</p>
        <Link to="/" className="btn btn-primary mt-4">Back home</Link>
      </div>
    </div>
  );
}
