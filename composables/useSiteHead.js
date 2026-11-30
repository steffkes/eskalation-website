// meta tags + schema.org data, shared by all layouts
export const useSiteHead = (event) => {
  useSeoMeta({
    ogImage: event.url + "/og.jpg",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    description: event.description,
  });

  useHead({
    titleTemplate: (pageTitle) =>
      [pageTitle, event.name].filter(Boolean).join(" | "),
    viewport: "width=device-width, initial-scale=1",
    htmlAttrs: { lang: "de" },
    charset: "utf-8",
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "apple-mobile-web-app-title", content: event.name },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify(event),
      },
    ],
    link: [
      {
        rel: "shortcut icon",
        href: "/favicon.ico",
      },
    ],
  });
};
