import { NavLink } from "react-router-dom";
import { asset } from "../lib/util";

export default function About() {
  return (
    <div className="page about">
      <section className="about-story">
        <h2 className="about-kicker">Our Story</h2>
        <p className="about-quote">
          “Born out of a love for clean, everyday fragrance, Cloudberry creates
          scents that feel light, modern, and effortless…”
        </p>
        <NavLink to="/store" className="hero-cta">Discover Our Scents</NavLink>
      </section>

      <section className="about-values">
        {[
          ["🌿","Freshness"],
          ["🤝","Trust & Transparency"],
          ["♻️","Sustainability"],
          ["✨","Innovation"],
        ].map(([ico,txt]) => (
          <div key={txt} className="value-pill"><span className="v-ico">{ico}</span> <span>{txt}</span></div>
        ))}
      </section>

      <section className="about-panel">
        <div className="about-panel-col">
          <h3 className="about-panel-title">Vision</h3>
          <p>To be the go-to brand for clean, uplifting scents—supporting confident self-expression and a calmer everyday.</p>
        </div>
        <div className="about-panel-divider" aria-hidden="true" />
        <div className="about-panel-col">
          <h3 className="about-panel-title">Mission</h3>
          <p>To craft gentle, skin-friendly fragrances and deliver them with integrity, care, and outstanding customer experience.</p>
        </div>
      </section>

      <section className="about-team">
        <h4 className="about-kicker">Meet The Founder</h4>
        <div className="team-grid">
          <div className="team-card">
            <img src={asset("/Profile.png")} alt="Justine Lacatan" className="avatar"
              loading="lazy" onError={(e)=>{e.currentTarget.style.display="none"}}/>
            <h5>Justine Lacatan</h5>
            <small>Founder & Maker</small>
            <p>Creates unique, high-quality fragrances inspired by nature and self-expression.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
