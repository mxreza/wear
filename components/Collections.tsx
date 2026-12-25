import { collectionHref, collectionPage, collections, productHref, productsIn, sections } from "@/content/site";
import CareLabel from "./CareLabel";
import Media from "./Media";
import SectionHeader from "./SectionHeader";

/** All four collections in a balanced 2×2 grid on desktop; swipeable row on phones. */
export default function Collections() {
  const s = sections.collections;
  return (
    <section id="collections" className="collections" aria-labelledby="collections-title">
      <div className="container collections-inner">
        <div className="collections-head">
          <SectionHeader id="collections" no={s.no} label={s.label} />
          <h2 id="collections-title" className="collections-title rv" data-reveal>{s.title}</h2>
        </div>
        <ul className="collections-row" data-reveal>
          {collections.map((c, i) => (
            <li key={c.id} className="card collection-card rv" style={{ ["--i" as string]: i }}>
              <a className="collection-media-link" href={collectionHref(c.id)} aria-label={`${collectionPage.viewAll}: ${c.name}`}>
                <Media src={c.image} label={c.imageLabel} ratio="3 / 2" parallax={Boolean(c.image && !c.imageContain)} contain={c.imageContain} />
              </a>
              <div className="card-body">
                <div className="card-title-row">
                  <a href={collectionHref(c.id)} className="collection-title-link">
                    <CareLabel as="h3">{c.name}</CareLabel>
                  </a>
                  {c.isNew && <CareLabel variant="gold" size="sm">جدید</CareLabel>}
                </div>
                <p className="muted card-text">{c.text}</p>
                <dl className="card-materials">
                  <dt>{c.materialsLabel ?? (c.id === "pack" ? "اقلام" : "پارچه")}</dt>
                  {c.materials.map((m) => <dd key={m}>{m}</dd>)}
                </dl>
                <ul className="card-products" aria-label={`محصولات ${c.name}`}>
                  {productsIn(c.id).map((p) => (
                    <li key={p.slug}><a className="chip" href={productHref(p.slug)}>{p.title}</a></li>
                  ))}
                </ul>
                <a className="lb-cta collection-more" href={collectionHref(c.id)}>
                  {collectionPage.viewAll}
                  <span className="lb-cta-arrow" aria-hidden="true">←</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
