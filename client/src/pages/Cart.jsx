import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2 className="brand-font" style={{ fontSize: 36 }}>Your cart is empty 🎀</h2>
          <p className="muted">Looks like there's nothing pretty in here yet.</p>
          <Link to="/shop" className="btn btn-primary mt-4">START SHOPPING</Link>
        </div>
      </div>
    );
  }

  const shippingFee = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shippingFee;

  return (
    <div className="container">
      <h1 className="section-title" style={{ marginTop: 0 }}>Your Cart 🛍️</h1>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product._id}>
              <td style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={product.image} alt={product.name} />
                <Link to={`/product/${product._id}`}>{product.name}</Link>
              </td>
              <td>Rs. {product.price.toLocaleString()}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQty(product._id, Number(e.target.value))}
                  style={{ width: 60, padding: 6, borderRadius: 6, border: '1px solid #ffc7dd' }}
                />
              </td>
              <td>Rs. {(product.price * quantity).toLocaleString()}</td>
              <td>
                <button className="icon-btn" onClick={() => remove(product._id)} aria-label="Remove">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <div className="row"><span>Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></div>
        <div className="row">
          <span>Shipping</span>
          <span>{shippingFee === 0 ? 'FREE 🎉' : `Rs. ${shippingFee}`}</span>
        </div>
        <div className="row total"><span>Total</span><span>Rs. {total.toLocaleString()}</span></div>

        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
            CHECKOUT →
          </button>
          <button className="btn btn-outline" onClick={clear}>Clear cart</button>
          <Link to="/shop" className="btn btn-outline">Keep shopping</Link>
        </div>
      </div>
    </div>
  );
}
