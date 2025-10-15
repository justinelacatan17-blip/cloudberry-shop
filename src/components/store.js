import { Link } from "react-router-dom";
import { useMemo, useRef, useState } from "react";
import { PRODUCTS } from "../lib/products";
import { asset, money } from "../lib/util";
import { sendEmail } from "../lib/email";

export default function Store({ onAdd, onOpenCart, canBuy }) {
  const joinFormRef = useRef(null);
  const [joinSending, setJoinSending] = useState(false);

  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    if (joinSending) return;
    const form = joinFormRef.current;
    const email = form?.elements?.join_email?.value?.trim();
    const bot = form?.elements?.hp_field?.value;
    if (bot || !email) return;

    try {
      setJoinSending(true);
      await sendEmail({
        from_name: "Newsletter",
        from_email: email,
        subject: "Newsletter subscription",
        message: `Please add ${email} to the newsletter list. (Source: Cloudberry CTA Join)`,
      });
      form.reset();
      alert("Thanks! You're in. ✅");
    } catch (err) {
      console.error(err);
      alert("Oops! Can't subscribe right now. Please try again.");
    } finally {
      setJoinSending(false);
    }
  };

  const recs = useMemo(
    () => [
      { id: "product14", name: "Cloudberry Mini Set", price: 19.0, img: asset("/product14.png") },
      { id: "product15", name: "Cloudberry Duo", price: 59.0, img: asset("/product15.png") },
      { id: "product16", name: "Home Fragrance Kit", price: 39.0, img: asset("/product16.png") },
    ],
    []
  );

  const handleBuy = () => {
    if (!canBuy) return alert("Mag-add muna sa cart bago mag-Buy.");
    onOpenCart();
  };

  return (
    <div className="page store-page">
      <div className="store-hero">
        <div className="store-hero-word">Shop</div>
        <div className="store-hero-sub">Give All You Need</div>
      </div>

      <div className="store-wrap">
        <aside className="store-side">
          <div className="side-block">
            <h5 className="side-title">Category</h5>
            <ul className="side-list">
              {["All Products", "Perfume", "Gift Sets", "Discount"].map((label) => (
                <li key={label}>
                  <label className="check"><input type="checkbox" /><span>{label}</span></label>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="store-main">
          <div className="store-toolbar">
            <button className="btn-pill small">Filter</button>
            <div className="toolbar-spacer" />
            <button className="btn-pill small">Sort by</button>
            <button className="btn-pill small">Newest</button>
          </div>

          <div className="prod-grid">
            {PRODUCTS.map((p) => (
              <article className="prod-card" key={p.id}>
                <Link to={`/store/${p.id}`} className="thumb-link" aria-label={`View ${p.name}`}>
                  <div className="prod-thumb">
                    <img
                      src={p.img} data-alt={p.imgAlt} alt={p.name}
                      onError={(e) => {
                        const alt = e.currentTarget.getAttribute("data-alt");
                        if (alt && !e.currentTarget.dataset.triedAlt && alt !== e.currentTarget.src) {
                          e.currentTarget.dataset.triedAlt = "1";
                          e.currentTarget.src = alt;
                        } else { e.currentTarget.style.display = "none"; }
                      }}
                    />
                    <span className="tag">{p.tag}</span>
                  </div>
                </Link>

                <div className="prod-body">
                  <Link to={`/store/${p.id}`} className="prod-name linklike">{p.name}</Link>
                  <div className="prod-meta">
                    <span className="rating">{"★".repeat(Math.round(p.rating))}{" "}{ "☆".repeat(5 - Math.round(p.rating))}</span>
                    <span className="price">{money(p.price)}</span>
                  </div>
                  <div className="prod-actions">
                    <button className="btn-pill xsmall" onClick={() => onAdd(p, 1, "50ml")}>Add to Cart</button>
                    <button className="btn-pill xsmall" disabled={!canBuy} onClick={handleBuy} title={!canBuy ? "Add to cart first" : "Buy now"}>Buy Now</button>
                    <button className="btn-pill xsmall">Save</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="recs-title">Explore our recommendations</h3>
          <div className="recs-grid">
            {recs.map((r) => (
              <article className="rec-card" key={r.id}>
                <div className="rec-thumb">
                  <img src={r.img} alt={r.name} onError={(e) => (e.currentTarget.style.display = "none")} />
                </div>
                <div className="rec-info">
                  <h5>{r.name}</h5>
                  <div className="rec-meta"><span className="price">{money(r.price)}</span></div>
                  <div className="rec-actions">
                    <button className="btn-pill xsmall" onClick={() => alert("Added!")}>Add to Cart</button>
                    <button className="btn-pill xsmall" disabled={!canBuy} onClick={handleBuy} title={!canBuy ? "Add to cart first" : "Buy now"}>Buy Now</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="cta-bar">
            <div className="cta-text">
              <h4>Ready to Get <br/> Our New Stuff?</h4>
              <p>Join for early access to drops, special offers, and tips.</p>
            </div>
            <form ref={joinFormRef} className="cta-form" onSubmit={handleJoinSubmit}>
              <input type="text" name="hp_field" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
              <input name="join_email" type="email" placeholder="Your Email" required />
              <button type="submit" className="btn-pill" disabled={joinSending}>{joinSending ? "Joining..." : "Join"}</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
