import { useEffect } from 'react';
import { BRAND } from '../brand';
import { OG_IMAGE, SITE_URL, businessJsonLd, type PageSeo } from '../seo';

interface Props extends PageSeo {
  /** Omitted on the home page, where the brand name is the whole title. */
  brandSuffix?: boolean;
  /** schema.org objects to publish with the page. */
  jsonLd?: object[];
  /** "website" for the home page, "article" elsewhere is wrong — keep website. */
  type?: 'website' | 'profile';
}

/**
 * Per-page metadata.
 *
 * React 19 hoists <title>, <meta> and <link> rendered anywhere in the tree
 * into <head>, so this needs no helmet library — the page component just
 * renders one of these.
 */
export default function Seo({
  title,
  description,
  path,
  brandSuffix = true,
  jsonLd = [],
  type = 'website',
}: Props) {
  const fullTitle = brandSuffix ? `${title} | ${BRAND.name}` : title;
  const url = `${SITE_URL}${path}`;

  /**
   * Who this business is, repeated on every page.
   *
   * It costs a few hundred bytes and it means any single page can be read on
   * its own — an assistant that fetches only /menus still learns the name,
   * the phone number and the fact that this is London, Ontario. index.html
   * carries a copy for anything that neither runs JavaScript nor reads the
   * prerendered files; that copy is marked as a default and removed below.
   */
  const graph = [businessJsonLd(), ...jsonLd];

  /**
   * index.html carries a default title, description, canonical and social
   * tags, so that anything which does not run JavaScript still sees
   * something sensible. React appends its own rather than replacing them,
   * which would leave two canonicals pointing at different URLs — enough to
   * make Google ignore both. Once React's are in the document, drop the
   * defaults.
   */
  useEffect(() => {
    document.querySelectorAll('[data-default-seo]').forEach((el) => el.remove());
  }, []);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content={`${BRAND.name} — ${BRAND.tagline}`} />
      <meta property="og:locale" content="en_CA" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {graph.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // The objects come from our own code, never from user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
