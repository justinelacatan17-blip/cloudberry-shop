import { NavLink, useNavigate } from "react-router-dom";

export default function Nav({ cartCount, onOpenCart }) {
  const navigate = useNavigate();

  const smoothTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `/#${id}`);
  };

  const handleSectionClick = (e, id) => {
    if (id === "store") return; // allow normal route
    e.preventDefault();
    if (window.location.pathname !== "/") {
      navigate(`/#${id}`);
      setTimeout(() => smoothTo(id), 150);
    } else {
      smoothTo(id);
    }
  };

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "store", label: "Store" },
    { id: "sales", label: "Sales" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <nav className="nav">
      <div className="brand">Cloudberry</div>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.id}>
            <NavLink
              to={l.id === "store" ? "/store" : `/#${l.id}`}
              className="link as-link"
              onClick={(e) => handleSectionClick(e, l.id)}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <button className="cart-btn" onClick={onOpenCart} aria-label="Open cart">
        <svg className="cart-ico" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 .001 4A2 2 0 0 0 17 18zM6.2 5l.4 2h12.3a1 1 0 0 1 .98 1.2l-1.2 6a2 2 0 0 1-1.96 1.6H8a2 2 0 0 1-1.96-1.6L4.3 4H2V3h2.9a1 1 0 0 1 .98.8L6.2 5zM8 15h9.5l1-5H6.9l.9 4.5A1 1 0 0 0 8 15z"
          />
        </svg>
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </nav>
  );
}
