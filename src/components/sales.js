import { useState } from "react";
import { asset } from "../lib/util";

export default function Sales() {
  const [open, setOpen] = useState(false);
  return (
    <section id="sales" className="page sales-page">
      <div className="sales-hero sales-hero--single">
        <div className="sales-bgword" aria-hidden="true">Cloudberry</div>

        <div className="sales-visual single">
          <figure className="shot main single">
            <img src={asset("/product17.png")} alt="Cloudberry Max Eau de Parfum bottle"
                 onError={(e) => { e.currentTarget.style.display = "none"; }} />
          </figure>
          <div className="tone-captions"><span>Amber</span><span>Silver</span></div>
        </div>

        <div className="sales-copy">
          <div className="brand-mark" aria-label="Cloudberry">CB</div>
          <h1 className="stacked"><span>Cloud</span><span>berry</span><span>Max</span></h1>
          <p className="lead">
            Introducing <b>Cloudberry Max</b> — a balanced blend of resinous amber, clean musk, and creamy woods. High-fidelity aroma, effortless wear.
          </p>

          <button type="button" className="btn-soft" aria-expanded={open}
            aria-controls="sales-more" onClick={() => setOpen((v) => !v)}>
            {open ? "Hide" : "Read more"}
          </button>

          <div id="sales-more" className={`sales-desc ${open ? "open" : ""}`} role="region" aria-label="More about Cloudberry Max">
            A modern composition built around resinous amber and cashmere woods, lifted by airy white musk. Soft projection, long wear, skin-friendly formula—ideal for day to night layering.
          </div>

          <ul className="note-list" aria-label="Fragrance notes">
            <li>Amber resin</li><li>Cashmere woods</li><li>White musk</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
