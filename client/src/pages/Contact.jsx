import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <div className="container">
      <h1 className="section-title" style={{ marginTop: 0 }}>Contact Us 💌</h1>
      <p className="section-sub">Got questions, custom orders, or just want to say hi?</p>

      <div className="checkout-grid">
        <form className="form" onSubmit={submit}>
          {sent && <div className="alert alert-info">Message sent! We'll get back to you soon 💖</div>}
          <div>
            <label>Your name</label>
            <input required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" required />
          </div>
          <div>
            <label>Message</label>
            <textarea rows="5" required />
          </div>
          <button className="btn btn-primary btn-block" type="submit">SEND MESSAGE</button>
        </form>

        <aside className="cart-summary">
          <h3 className="brand-font" style={{ margin: 0, fontSize: 24 }}>Find us at</h3>
          <p>📷 Instagram: @starrybeads</p>
          <p>📧 hello@starrybeads.shop</p>
          <p>📍 Karachi, Pakistan</p>
          <p>🕐 Mon–Sat, 11am–8pm</p>
        </aside>
      </div>
    </div>
  );
}
