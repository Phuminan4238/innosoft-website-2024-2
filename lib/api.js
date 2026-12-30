// Base URL for server-side (getServerSideProps) requests.
// Talk to Strapi directly on localhost instead of going out through the
// public domain + nginx + TLS, which is several times slower per request.
// Client-side (browser) fetches must keep using the public URL.
export const SERVER_API_URL =
  process.env.API_INTERNAL_URL || "http://127.0.0.1:1337";
