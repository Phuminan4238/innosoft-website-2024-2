import Head from "next/head";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SITE_IMAGE } from "@/lib/site";

// `key` props let a page-level <Seo> override the defaults set in _app.js.
export default function Seo({ title, description, image, path = "/", noindex = false }) {
  const fullTitle = !title || title === SITE_TITLE ? SITE_TITLE : `${title} | ${SITE_NAME}`;
  const desc = (description || SITE_DESCRIPTION).slice(0, 300);
  const img = image || SITE_IMAGE;
  const url = `${SITE_URL}${path.split("?")[0].split("#")[0]}`;

  return (
    <Head>
      <title key="title">{fullTitle}</title>
      <meta key="description" name="description" content={desc} />
      <meta key="robots" name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <link key="canonical" rel="canonical" href={url} />

      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
      <meta key="og:locale" property="og:locale" content="th_TH" />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={desc} />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:image" property="og:image" content={img} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={fullTitle} />
      <meta key="twitter:description" name="twitter:description" content={desc} />
      <meta key="twitter:image" name="twitter:image" content={img} />
    </Head>
  );
}
