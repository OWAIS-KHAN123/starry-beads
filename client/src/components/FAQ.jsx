import { useState } from 'react';

const faqs = [
  {
    q: 'What are the delivery charges?',
    a: 'Rs. 250 flat shipping all over Pakistan. Orders above Rs. 3000 ship free 💖',
  },
  {
    q: 'Is the payment advance?',
    a: 'You can choose between Cash on Delivery or pay in advance via bank transfer.',
  },
  {
    q: 'When will I get my order?',
    a: 'Orders are dispatched within 1–2 working days and reach you in 3–5 working days.',
  },
  {
    q: 'What is the return and exchange policy?',
    a: 'Exchanges available within 3 days of delivery for unused items in original packaging.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section">
      <h2 className="section-title">LITTLE HELP CORNER 🎀</h2>
      <p className="section-sub">Find the most frequently asked questions below.</p>

      <div className="faq-list">
        {faqs.map((f, i) => (
          <div className="faq-item" key={i}>
            <button onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              {f.q}
              <span>{openIdx === i ? '▴' : '▾'}</span>
            </button>
            {openIdx === i && <div className="answer">{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
