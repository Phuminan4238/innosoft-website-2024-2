import { IBM_Plex_Sans_Thai } from "next/font/google";
import "@/styles/globals.css";
import { ContactModalProvider } from "@/components/common/ContactModal";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Seo from "@/components/common/Seo";
import { PAGE_META, SITE_URL, SITE_NAME, SITE_IMAGE } from "@/lib/site";

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ศูนย์นวัตกรรมซอฟต์แวร์และการประมวลผล (Innosoft KMUTT)",
  alternateName: SITE_NAME,
  url: SITE_URL,
  logo: SITE_IMAGE,
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMUTT)",
    url: "https://www.kmutt.ac.th",
  },
};

// Thin progress bar shown while the next page's data is loading, so a menu
// click gives immediate feedback instead of looking like nothing happened.
function RouteProgress() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let timer;
    const start = (url) => {
      if (url === router.asPath) return;
      // Avoid flashing the bar on fast transitions.
      timer = setTimeout(() => setLoading(true), 120);
    };
    const done = () => {
      clearTimeout(timer);
      setLoading(false);
    };
    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", done);
    router.events.on("routeChangeError", done);
    return () => {
      clearTimeout(timer);
      router.events.off("routeChangeStart", start);
      router.events.off("routeChangeComplete", done);
      router.events.off("routeChangeError", done);
    };
  }, [router]);

  if (!loading) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-1 overflow-hidden bg-orange-100">
      <div className="h-full w-1/3 bg-orange-500 animate-[route-progress_1s_ease-in-out_infinite]" />
      <style jsx global>{`
        @keyframes route-progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex-thai",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const meta = PAGE_META[router.pathname] || {};
  const noindex = router.pathname.startsWith("/login");

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
      </Head>
      <Seo title={meta.title} description={meta.description} path={router.asPath} noindex={noindex} />
      <RouteProgress />
      <div className={`${plexThai.variable} font-sans`}>
        <ContactModalProvider>
          <Component {...pageProps} />
        </ContactModalProvider>
      </div>
    </>
  );
}
