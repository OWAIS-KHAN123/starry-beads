import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts } from '../api/api.js';
import ProductCard from '../components/ProductCard.jsx';

const CATEGORIES = [
  'Beaded bags',
  'Gift boxes',
  'Bracelets',
  'Anklets',
  'Chains',
  'Beaded keychains',
];

export default function Shop() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setLoading(true);
    fetchProducts({ category, sort })
      .then(setProducts)
      .catch((e) => setErr(e.response?.data?.message || e.message))
      .finally(() => setLoading(false));
  }, [category, sort]);

  return (
    <div className="container">
      <h1 className="section-title" style={{ marginTop: 0 }}>
        {category ? category : 'Shop All'}
      </h1>
      <p className="section-sub">
        {category
          ? `Browse our cutest ${category.toLowerCase()}`
          : 'Everything pretty, in one place'}
      </p>

      <div className="shop-layout">
        <aside className="filters">
          <h4>Categories</h4>
          <div className="cat-list">
            <Link to="/shop" className={!category ? 'active' : ''}>All</Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                to={`/shop/${encodeURIComponent(c)}`}
                className={category === c ? 'active' : ''}
              >
                {c}
              </Link>
            ))}
          </div>

          <h4 className="mt-6">Sort</h4>
          <select
            className="form"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ padding: 8 }}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
        </aside>

        <div>
          {loading && <div className="center"><div className="spinner" /></div>}
          {err && <div className="alert alert-error">{err}</div>}

          {!loading && products.length === 0 && (
            <div className="empty-state">
              <h3>No products here yet</h3>
              <p className="muted">Try a different category or seed the database.</p>
            </div>
          )}

          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
