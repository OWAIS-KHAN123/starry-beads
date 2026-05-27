import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { createOrder } from '../api/api.js';

const initial = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'Pakistan',
  paymentMethod: 'cod',
};

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <h2>Nothing to check out 🎀</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/shop')}>
          Shop Now
        </button>
      </div>
    );
  }

  const shippingFee = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shippingFee;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const payload = {
        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
        },
        items: items.map((i) => ({ product: i.product._id, quantity: i.quantity })),
        paymentMethod: form.paymentMethod,
      };
      const order = await createOrder(payload);
      clear();
      navigate(`/order/${order._id}`);
    } catch (e2) {
      setErr(e2.response?.data?.message || e2.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1 className="section-title" style={{ marginTop: 0 }}>Checkout 💌</h1>

      <div className="checkout-grid">
        <form className="form" onSubmit={submit}>
          {err && <div className="alert alert-error">{err}</div>}

          <div>
            <label>Full name</label>
            <input name="name" required value={form.name} onChange={onChange} />
          </div>

          <div className="row-2">
            <div>
              <label>Email</label>
              <input type="email" name="email" required value={form.email} onChange={onChange} />
            </div>
            <div>
              <label>Phone</label>
              <input name="phone" required value={form.phone} onChange={onChange} />
            </div>
          </div>

          <div>
            <label>Address</label>
            <textarea name="address" rows="2" required value={form.address} onChange={onChange} />
          </div>

          <div className="row-2">
            <div>
              <label>City</label>
              <input name="city" required value={form.city} onChange={onChange} />
            </div>
            <div>
              <label>Postal code</label>
              <input name="postalCode" value={form.postalCode} onChange={onChange} />
            </div>
          </div>

          <div>
            <label>Payment method</label>
            <select name="paymentMethod" value={form.paymentMethod} onChange={onChange}>
              <option value="cod">Cash on Delivery</option>
              <option value="card">Bank Transfer / Card (manual)</option>
            </select>
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? 'Placing order…' : `PLACE ORDER — Rs. ${total.toLocaleString()}`}
          </button>
        </form>

        <aside className="cart-summary">
          <h3 className="brand-font" style={{ margin: 0, fontSize: 24 }}>Order summary</h3>
          {items.map(({ product, quantity }) => (
            <div className="row" key={product._id}>
              <span>{product.name} × {quantity}</span>
              <span>Rs. {(product.price * quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="row"><span>Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></div>
          <div className="row">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'FREE 🎉' : `Rs. ${shippingFee}`}</span>
          </div>
          <div className="row total"><span>Total</span><span>Rs. {total.toLocaleString()}</span></div>
        </aside>
      </div>
    </div>
  );
}
