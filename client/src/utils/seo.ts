export interface MetaProps {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  type?: string;
  jsonLd?: Record<string, any>;
}

export const updatePageSEO = ({
  title,
  description,
  image,
  canonical,
  type = 'website',
  jsonLd,
}: MetaProps): void => {
  if (typeof document === 'undefined') return;

  const fullTitle = title ? `${title} | HABIQUE` : 'HABIQUE — Unique Habitats. Thoughtfully Designed.';
  document.title = fullTitle;

  // Set meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && description) {
    metaDesc.setAttribute('content', description);
  }

  // Set OpenGraph title
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', fullTitle);
  }

  // Set OpenGraph description
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && description) {
    ogDesc.setAttribute('content', description);
  }

  // Set OpenGraph image
  if (image) {
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', image);
  }

  // Inject JSON-LD Schema
  if (jsonLd) {
    let script = document.querySelector('#habique-schema-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'habique-schema-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }
};
