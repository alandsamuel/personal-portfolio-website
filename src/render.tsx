import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { site } from "@/data/site";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

type Page = { title: string; description: string; element: ReactElement; jsonLd?: object };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  jobTitle: "Senior fullstack developer",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  sameAs: site.socials.map(({ href }) => href),
};

const pages: Record<string, Page> = {
  "/": { title: site.title, description: site.description, element: <Home />, jsonLd: person },
};

const notFound: Page = {
  title: "Page not found | Aland Samuel Tiwa",
  description: "This address does not lead to a page on the portfolio of Aland Samuel Tiwa.",
  element: <NotFound />,
};

const Head = ({ path, page }: { path: string; page: Page }) => (
  <>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:type" content="website" />
    <meta property="og:image" content={`${site.url}/og.png`} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={site.headline} />
    <meta name="twitter:card" content="summary_large_image" />
    {page === notFound ? (
      <meta name="robots" content="noindex" />
    ) : (
      <>
        <link rel="canonical" href={site.url + path} />
        <meta property="og:url" content={site.url + path} />
      </>
    )}
    {page.jsonLd && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page.jsonLd).replace(/</g, "\\u003c") }} />
    )}
  </>
);

export const paths = Object.keys(pages);

/** Fills the index.html template for a path. Unknown paths get the 404 page. */
export function render(path: string, template: string) {
  const page = pages[path.endsWith("/") ? path : `${path}/`] ?? notFound;
  return template
    .replace("<!--head-->", () => renderToStaticMarkup(<Head path={path} page={page} />))
    .replace("<!--app-->", () => renderToStaticMarkup(page.element));
}

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((path) => `  <url><loc>${site.url}${path}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
