export const SITE_URL = "https://innosoft.kmutt.ac.th";
export const SITE_NAME = "Innosoft KMUTT";
export const SITE_TITLE =
  "ศูนย์นวัตกรรมซอฟต์แวร์และการประมวลผล มจธ. | Innosoft KMUTT";
export const SITE_DESCRIPTION =
  "ศูนย์นวัตกรรมซอฟต์แวร์และการประมวลผล (Innosoft) มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.) ให้บริการพัฒนาซอฟต์แวร์และระบบประมวลผลสมรรถนะสูง — Software Development and High Performance Computing Service, KMUTT.";
export const SITE_IMAGE = `${SITE_URL}/img/innosoft-logo.png`;

// Per-route defaults (pathname -> title/description).
export const PAGE_META = {
  "/": { title: SITE_TITLE },
  "/about": {
    title: "เกี่ยวกับเรา | About",
    description: "วิสัยทัศน์และพันธกิจของศูนย์นวัตกรรมซอฟต์แวร์และการประมวลผล (Innosoft) มจธ.",
  },
  "/service": {
    title: "บริการ | Services",
    description: "บริการของ Innosoft: rCloud, Design, Development และ Training",
  },
  "/project": { title: "ผลงาน | Projects" },
  "/teams": { title: "ทีมงาน | Team" },
  "/isap": {
    title: "ISAP",
    description: "ISAP — Innosoft Student Associate Program: ลองเป็น Junior ตัวจริงก่อนเรียนจบ ทำงานจริงกับโปรเจกต์จริงของ มจธ.",
  },
  "/blog": { title: "บทความและข่าวสาร | Blog" },
};

// Static routes listed in sitemap.xml.
export const SITEMAP_ROUTES = ["/", "/about", "/service", "/project", "/teams", "/isap", "/blog"];
