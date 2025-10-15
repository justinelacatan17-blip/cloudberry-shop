import { money } from "../lib/util";

export default function CartPanel({ open, items, onClose, onInc, onDec, onRemove }) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <>
      {open && <div className="cart-backdrop" onClick={onClose} />}
      <aside className={`cart-panel ${open ? "open" : ""}`} aria-hidden={!open}>
        <header className="cart-head">
          <button className="btn-back" onClick={onClose} aria-label="Back to shop">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
            <span>Back</span>
          </button>
          <h4>My Cart</h4>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">Your cart is empty.</div>
        ) : (
          <ul className="cart-list">
            {items.map((it) => (
              <li key={it.key} className="cart-row">
                <img src={it.img} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
                <div className="cart-info">
                  <b className="cart-name">{it.name}</b>
                  <div className="cart-meta">
                    <span>{it.size}</span> • <span>{money(it.price)}</span>
                  </div>
                  <div className="cart-qty">
                    <button onClick={() => onDec(it.key)}>-</button>
                    <input value={it.qty} readOnly />
                    <button onClick={() => onInc(it.key)}>+</button>
                  </div>
                </div>

                <button className="btn-icon cart-remove" onClick={() => onRemove(it.key)} aria-label={`Remove ${it.name}`} title="Remove">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v9h-2V9zm4 0h2v9h-2V9zM7 9h2v9H7V9z" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="cart-foot">
          <div className="cart-total">
            <span>Total</span>
            <b>{money(total)}</b>
          </div>
          <button className="btn-pill cart-checkout" disabled={items.length === 0} onClick={() => alert("Checkout demo only.")}>
            Buy
          </button>
        </footer>
      </aside>
    </>
  );
}
