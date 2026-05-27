import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProduct } from '../api/api.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetchProduct(id)
      .then(setProduct)
      .catch((e) => setErr(e.response?.data?.message || e.message));
  }, [id]);

  if (err) return <div className="container"><div className="alert alert-error">{err}</div></div>;
  if (!product) return <div className="container center"><div className="spinner" /></div>;

  const handleAdd = () => {
    add(product, qty);
    navigate('/cart');
  };

  return (
    <div className="container">
      <div className="product-detail">
        <div className="pd-img">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="pd-info">
          <h1>{product.name}</h1>
          <div className="price">Rs. {product.price.toLocaleString()}</div>
          <p className="muted">{product.description}</p>
          <div className="stock">
            {product.stock > 0 ? `In stock: ${product.stock}` : 'Out of stock'}
          </div>

          <div className="qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              disabled={product.stock === 0}
              onClick={handleAdd}
            >
              ADD TO CART 🛒
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/shop')}>
              ← Keep browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
