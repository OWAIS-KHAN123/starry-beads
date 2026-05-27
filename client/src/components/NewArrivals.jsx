import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/api.js';
import ProductCard from './ProductCard.jsx';

export default function NewArrivals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetchProducts({ limit: 8, sort: 'newest' })
      .then((data) => setItems(data))
      .catch((e) => setErr(e.response?.data?.message || e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section">
      <h2 className="section-title">
        <span className="emoji">🌹</span> NEW ARRIVALS <span className="emoji">🌹</span>
      </h2>
      <p className="section-sub">Freshly added — go grab them first</p>

      {loading && <div className="center"><div className="spinner" /></div>}
      {err && <div className="alert alert-error">{err}</div>}

      {!loading && items.length === 0 && (
        <div className="empty-state">
          <p className="muted">No products yet. Run <code>npm run seed</code> on the server to populate dummy products.</p>
        </div>
      )}

      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  );
}
