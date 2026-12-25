import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  brand, collectionById, collectionHref, collectionPage, collections, contact,
  lookbookLabels, productHref, productPage, productsIn, SITE_URL,
} from "@/content/site";
import { faDigits } from "@/lib/fa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import CareLabel from "@/components/CareLabel";
import Media from "@/components/Media";
import Stitch from "@/components/Stitch";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ id: c.id }));
}

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = collectionById((await params).id);
  if (!c) return {};
  const url = `${SITE_URL}${collectionHref(c.id)}`;
  const cover = c.image || brand.ogImage;
  const title = `${c.name} | ${brand.name}`;
  return {
    title,
    description: c.text,
    alternates: { canonical: collectionHref(c.id) },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url,
      siteName: brand.name,
      title,
      description: c.text,
      images: [{ url: cover, alt: c.imageLabel }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: c.text,
      images: [cover],
    },
  };
}

export default async function CollectionPage({ params }: Params) {
  const c = collectionById((await params).id);
  if (!c) notFound();
  const items = productsIn(c.id);
  const index = collections.findIndex((x) => x.id === c.id);
  const others = collections.filter((x) => x.id !== c.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: c.name,
        description: c.text,
        url: `${SITE_URL}${collectionHref(c.id)}`,
        image: `${SITE_URL}${c.image || brand.ogImage}`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}${productHref(p.slug)}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: collectionPage.breadcrumbHome, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: collectionPage.breadcrumbRoot, item: `${SITE_URL}/#collections` },
          { "@type": "ListItem", position: 3, name: c.name, item: `${SITE_URL}${collectionHref(c.id)}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header home={false} />
      <main id="main">
        <section className="collection-page" aria-labelledby="collection-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="مسیر صفحه">
              <ol>
                <li><a href="/">{collectionPage.breadcrumbHome}</a></li>
                <li><a href="/#collections">{collectionPage.breadcrumbRoot}</a></li>
                <li aria-current="page">{c.name}</li>
              </ol>
            </nav>

            <div className="collection-hero">
              <div className="collection-hero-copy">
                <p className="product-no latin" dir="ltr">No. {String(index + 1).padStart(2, "0")}</p>
                <div className="card-title-row">
                  <CareLabel>{collectionPage.breadcrumbRoot}</CareLabel>
                  {c.isNew && <CareLabel variant="gold" size="sm">جدید</CareLabel>}
                </div>
                <h1 id="collection-title" className="product-title">{c.name}</h1>
                <p className="lead">{c.text}</p>
                <p className="collection-count">{faDigits(items.length)} {collectionPage.countSuffix}</p>
                <div className="product-actions">
                  <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>تماس برای سفارش عمده</a>
                  <a className="link" href="/#collections">{collectionPage.back}</a>
                </div>
              </div>
              <div className="collection-hero-media">
                <Media src={c.image} label={c.imageLabel} ratio="4 / 3" priority contain={c.imageContain} />
              </div>
            </div>

            <Stitch id={`col-${c.id}`} />

            <div className="collection-products-grid">
              {items.map((p, i) => (
                <article key={p.slug} className="lb-item">
                  <a className="lb-card-link" href={productHref(p.slug)} aria-label={`${productPage.view}: ${p.title}`}>
                    <div className="lb-media">
                      <Media src={p.images[0]?.src} label={p.images[0]?.label ?? p.title} ratio="4 / 5" contain={p.images[0]?.contain} />
                    </div>
                    <div className="lb-caption">
                      <div className="lb-meta">
                        <span className="lb-title">{p.title}</span>
                        <span className="lb-no latin" dir="ltr" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <dl className="garment-label">
                        <dt>{lookbookLabels.fabric}</dt><dd>{p.fabric}</dd>
                        <dt>{lookbookLabels.use}</dt><dd>{p.use}</dd>
                        <dt>{lookbookLabels.type}</dt><dd>{p.type}</dd>
                      </dl>
                      <span className="lb-cta" aria-hidden="true">
                        {productPage.view}
                        <span className="lb-cta-arrow">←</span>
                      </span>
                    </div>
                  </a>
                </article>
              ))}
            </div>

            <section className="related" aria-labelledby="other-collections-title" data-reveal>
              <h2 id="other-collections-title" className="h2 rv">{collectionPage.otherCollections}</h2>
              <ul className="related-row">
                {others.map((o, i) => (
                  <li key={o.id} className="card rv" style={{ ["--i" as string]: i }}>
                    <a href={collectionHref(o.id)} className="related-link">
                      <Media src={o.image} label={o.imageLabel} ratio="4 / 3" contain={o.imageContain} />
                      <span className="card-body">
                        <span className="lb-title">{o.name}</span>
                        <span className="muted card-text">{faDigits(productsIn(o.id).length)} {collectionPage.countSuffix}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
        <Contact />
      </main>
      <Footer home={false} />
    </>
  );
}
