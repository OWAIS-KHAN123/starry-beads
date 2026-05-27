import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="product-card">
      {product.isNew && <span className="pc-tag">NEW</span>}
      {!product.isNew && product.isBestseller && (
        <span className="pc-tag bestseller">BESTSELLER</span>
      )}
      <div className="pc-img">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="pc-body">
        <div className="pc-name">{product.name}</div>
        <div className="pc-price">Rs. {product.price.toLocaleString()}</div>
      </div>
    </Link>
  );
}
