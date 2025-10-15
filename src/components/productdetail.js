import { useParams, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { PRODUCTS } from "../lib/products";
import { money } from "../lib/util";

export default function ProductDetail({ onAdd, canBuy, onOpenCart }) {
  const { id } = useParams();
  const nav = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);

  const [imgIndex] = useState(0);
  const [size, setSize] = useState("50ml");
  const [qty, setQty] = useState(1);
  const mainImg = product?.gallery?.[imgIndex] || product?.img;

  if (!product) {
    return (
      <div className="page">
        <h1>Product not found</h1>
        <p>We couldn't find that Cloudberry item.</p>
        <button className="btn-pill" onClick={() => nav("/store")}>Back to Store</button>
      </div>
    );
  }

  const handleBuy = () => {
    if (!canBuy) return alert("Mag-add muna sa cart bago mag-Buy.");
    onOpenCart();
  };

  return (
    <div className="page product-page">
      <div className="detail-crumbs">
        <NavLink to="/store" className="tiny-link">Home</NavLink> / Shop / Product Details
      </div>

      <div className="detail-grid">
        <section className="detail-gallery">
          <div className="detail-mainimg">
            {mainImg ? (
              <img src={mainImg} alt={product.name} onError={(e)=>{e.currentTarget.style.display="none"}} />
            ) : (<div className="img-fallback" />)}
          </div>
        </section>

        <section className="detail-info">
          <div className="detail-cat">{product.category}</div>
          <h2 className="detail-title">{product.name}</h2>

          <div className="detail-meta">
            <span className="stars">{"★".repeat(Math.round(product.rating))}{" "}{ "☆".repeat(5 - Math.round(product.rating))}</span>
            <span className="muted">({product.reviews} reviews)</span>
            <span className="badge ok">In stock</span>
          </div>

          <div className="detail-price">
            <span className="new">{money(product.price)}</span>
            <span className="old">{money(product.compareAt)}</span>
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-row">
            <div className="label">Size/Volume</div>
            <div className="pills">
              {["30ml","50ml","80ml","100ml"].map((s) => (
                <button key={s} className={`pill ${s === size ? "active" : ""}`} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">-</button>
              <input value={qty} readOnly />
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
            </div>
            <button className="btn-pill" onClick={() => onAdd(product, qty, size)}>Add To Cart</button>
            <button className="btn-pill" onClick={handleBuy} disabled={!canBuy} title={!canBuy ? "Add to cart first" : "Buy now"}>Buy Now</button>
            <button className="btn-icon" aria-label="Save">♡</button>
          </div>

          <div className="detail-small">
            <div>SKU: <b>{product.sku}</b></div>
            <div>Tags: {product.notes.join(", ")}</div>
            <div>Share: ● ● ●</div>
          </div>
        </section>
      </div>

      <section className="detail-tabs">
        <nav className="tabs">
          <button className="tab">Description</button>
          <button className="tab">Additional Information</button>
          <button className="tab active">Review</button>
        </nav>

        <div className="review-wrap">
          <div className="score">
            <div className="big">{product.rating}</div>
            <div className="stars">{"★".repeat(Math.round(product.rating))}{" "}{ "☆".repeat(5 - Math.round(product.rating))}</div>
            <small className="muted">{product.reviews} Reviews</small>
          </div>
        </div>

        <div className="review-list">
          <article className="review">
            <div className="review-head">
              <b>Unknown</b><span className="muted">Verified</span>
              <span className="right muted">1 month ago</span>
            </div>
            <div className="stars">★★★★☆</div>
            <p>Absolutely love this product! Clean and soft—lasts without being overpowering. Perfect for everyday wear.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
