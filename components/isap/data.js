import { attrs, mediaUrl } from "@/lib/strapi";

/**
 * ISAP page (Figma 4:6313) fallback copy + Strapi normalisers.
 * Every Strapi field is optional: when the new `isap*` / `faqs` / `testimonials`
 * endpoints are not deployed yet, the page renders the Figma copy below.
 */

export const FALLBACK_HERO_IMAGE = "/img/isap/hero-photo.jpg";
export const DETAILS_ANCHOR = "isap-about";

// Figma 4:6324 "Micro facts" (placeholders are in the design itself)
export const FALLBACK_FACTS = [
  { value: "[วันที่]", label: "เปิดรับสมัครรอบถัดไป" },
  { value: "[XX]", label: "ตำแหน่งที่เปิดรับ" },
  { value: "[X เดือน]", label: "ระยะเวลาโครงการ" },
];

// Figma 4:8948 (closed hero)
export const FALLBACK_CLOSED = {
  title: "ปิดรับสมัครแล้ว",
  subtitle: "ติดตามการเปิดรับสมัครรอบถัดไป",
};

// Figma 4:6358 "ISAP card" x4
export const FALLBACK_WHAT_YOU_DO = [
  {
    title: "ลงมือทำโปรเจกต์จริง",
    description:
      "ร่วมพัฒนาระบบจริงให้กับหน่วยงานภายใน มจธ. ตั้งแต่การทำความเข้าใจโจทย์ วางแผน ออกแบบ พัฒนา ไปจนถึงการส่งมอบผลงานที่สามารถนำไปใช้งานได้จริง",
  },
  {
    title: "มี Mentor คอยดูแล",
    description:
      "เรียนรู้และพัฒนาทักษะไปพร้อมกับพี่เลี้ยงมากประสบการณ์ คอยให้คำแนะนำอย่างใกล้ชิด พร้อมรับ Feedback และ Review อย่างต่อเนื่องเพื่อให้เข้าใจการทำงานและพัฒนาผลงานให้ดียิ่งขึ้น",
  },
  {
    title: "ทำงานเป็นทีมแบบมืออาชีพ",
    description:
      "สัมผัสประสบการณ์การทำงานร่วมกับทีมพัฒนาซอฟต์แวร์จริง ผ่านเครื่องมือและกระบวนการทำงานอย่าง Git, Code Review และ Sprint Planning พร้อมฝึกการสื่อสาร แบ่งหน้าที่ และแก้ไขปัญหาร่วมกัน",
  },
  {
    title: "ได้ใบรับรองและ Portfolio",
    description:
      "เก็บเกี่ยวประสบการณ์จากการทำงานจริง พร้อมรับประกาศนียบัตรและนำผลงานที่พัฒนาไปต่อยอดเป็น Portfolio เพื่อแสดงทักษะและประสบการณ์ในการสมัครงานในอนาคต",
  },
];

// Figma 4:6373 requirement cards (white / black / orange)
export const FALLBACK_REQUIREMENTS = [
  { title: "นักศึกษา มจธ. ชั้นปี [X] ขึ้นไป" },
  { title: "มีเวลาให้โครงการสัปดาห์ละ [X] ชั่วโมง" },
  { title: "พร้อมเรียนรู้ ไม่จำเป็นต้องมีประสบการณ์ทำงาน" },
];

// Figma 4:6970 Role picker. Only "System Engineer" has a detail panel in Figma;
// the other four details are placeholder copy until `isap-positions` is filled in.
const META_PLACEHOLDER = { slots: "[X] ตำแหน่ง", mode: "[Onsite / Hybrid]", duration: "[X เดือน]" };
export const FALLBACK_ROLES = [
  {
    title: "System Engineer",
    subtitle: "Infrastructure / Cloud",
    description:
      "ดูแลระบบและโครงสร้างพื้นฐานเบื้องหลังบริการของศูนย์ ตั้งแต่เซิร์ฟเวอร์จนถึงคลัสเตอร์ HPC",
    tasks: [
      "ช่วยติดตั้งและดูแลเซิร์ฟเวอร์ เครือข่าย และคลัสเตอร์",
      "เฝ้าระวัง แก้ไขปัญหา และปรับปรุงประสิทธิภาพของระบบ",
      "จัดทำเอกสารและสคริปต์อัตโนมัติสำหรับงานดูแลระบบ",
    ],
    skills: ["Linux command line", "พื้นฐานเครือข่าย", "Shell / Python เบื้องต้น"],
    niceToHave: ["Docker / Container", "Cloud", "Slurm / HPC"],
    ...META_PLACEHOLDER,
  },
  {
    title: "Software Engineer",
    subtitle: "React / Next.js",
    description: "พัฒนาเว็บแอปพลิเคชันและระบบสารสนเทศให้กับหน่วยงานภายใน มจธ. ร่วมกับทีมพัฒนาของศูนย์",
    tasks: [
      "พัฒนาฟีเจอร์ฝั่ง Frontend และ Backend ตามโจทย์จริง",
      "เขียนโค้ดผ่าน Git และ Code Review ร่วมกับทีม",
      "ทดสอบและแก้ไขข้อผิดพลาดก่อนส่งมอบ",
    ],
    skills: ["JavaScript / TypeScript", "React", "Git"],
    niceToHave: ["Next.js", "REST API", "SQL"],
    ...META_PLACEHOLDER,
  },
  {
    title: "QA Engineer",
    subtitle: "Manual / Automation Testing",
    description: "ตรวจสอบคุณภาพของระบบก่อนส่งมอบ เพื่อให้ผู้ใช้ได้ซอฟต์แวร์ที่ใช้งานได้จริงและเสถียร",
    tasks: [
      "เขียน Test case และทดสอบระบบแบบ Manual",
      "ช่วยพัฒนา Automation test สำหรับฟีเจอร์หลัก",
      "รายงานและติดตามข้อผิดพลาดร่วมกับทีมพัฒนา",
    ],
    skills: ["การคิดเชิงวิเคราะห์", "พื้นฐานการทดสอบซอฟต์แวร์", "ความละเอียดรอบคอบ"],
    niceToHave: ["Playwright / Cypress", "API testing", "CI/CD"],
    ...META_PLACEHOLDER,
  },
  {
    title: "Data Engineer",
    subtitle: "Python / SQL / Data Pipeline",
    description: "จัดการและเตรียมข้อมูลให้พร้อมใช้งาน ตั้งแต่การดึงข้อมูล แปลงข้อมูล จนถึงการนำไปวิเคราะห์",
    tasks: [
      "ออกแบบและพัฒนา Data pipeline",
      "เขียน Query และจัดเตรียมข้อมูลสำหรับรายงาน",
      "ดูแลคุณภาพและความถูกต้องของข้อมูล",
    ],
    skills: ["Python", "SQL", "พื้นฐานฐานข้อมูล"],
    niceToHave: ["Airflow", "Spark", "Data visualization"],
    ...META_PLACEHOLDER,
  },
  {
    title: "UX/UI Designer",
    subtitle: "Figma / User Research",
    description: "ออกแบบประสบการณ์ผู้ใช้และหน้าจอของระบบจริง โดยเริ่มจากการทำความเข้าใจผู้ใช้",
    tasks: [
      "สัมภาษณ์และทำความเข้าใจผู้ใช้งาน",
      "ออกแบบ Wireframe และ Prototype บน Figma",
      "ทำงานร่วมกับทีมพัฒนาเพื่อส่งต่องานออกแบบ",
    ],
    skills: ["Figma", "พื้นฐาน UX/UI", "การสื่อสาร"],
    niceToHave: ["Design system", "Usability testing", "Prototyping"],
    ...META_PLACEHOLDER,
  },
];

// Figma 4:8872 "Alumni project card" x3
export const FALLBACK_ALUMNI_PROJECTS = [
  { id: null, title: "ระบบจองห้องประชุมสำหรับคณะ", meta: "[ชื่อ นามสกุล] · ISAP รุ่น 3", tag: "Frontend", image: null },
  { id: null, title: "API กลางสำหรับระบบบริการนักศึกษา", meta: "[ชื่อ นามสกุล] · ISAP รุ่น 4", tag: "Backend", image: null },
  { id: null, title: "ออกแบบแอปติดตามงานภายในศูนย์", meta: "[ชื่อ นามสกุล] · ISAP รุ่น 4", tag: "UX/UI", image: null },
];

// Figma 4:8876 "Stories carousel"
export const FALLBACK_STORIES = [
  {
    name: "[ชื่อ นามสกุล]",
    role: "ISAP รุ่น 1 · Frontend Developer",
    quote:
      "ได้ลองทำงานกับโปรเจกต์จริงตั้งแต่สัปดาห์แรก มีพี่ๆ คอยรีวิวโค้ดและให้คำแนะนำ ทำให้เข้าใจการทำงานเป็นทีมมากกว่าที่เรียนในห้อง",
    photo: null,
  },
  {
    name: "[ชื่อ นามสกุล]",
    role: "ISAP รุ่น 1 · Backend Developer",
    quote:
      "ไม่เคยมีประสบการณ์มาก่อน แต่ที่นี่เริ่มจากงานเล็กๆ แล้วค่อยขยับไปงานที่ใหญ่ขึ้น พอจบโครงการมี Portfolio ไปสมัครงานได้เลย",
    photo: null,
  },
  {
    name: "[ชื่อ นามสกุล]",
    role: "ISAP รุ่น 4 · UX/UI Designer",
    quote:
      "การได้ทำงานกับ Mentor ที่เป็นคนทำงานจริงช่วยให้เห็นว่ากระบวนการพัฒนาซอฟต์แวร์จริงๆ เป็นอย่างไร",
    photo: null,
  },
];

// Figma 4:8879 FAQ list
export const FALLBACK_FAQS = [
  {
    question: "ไม่เคยทำงานจริงมาก่อน สมัครได้ไหม?",
    answer:
      "ได้! ไม่จำเป็นต้องมีประสบการณ์ทำงานมาก่อน ขอเพียงมีความรู้พื้นฐานในสายงานที่สนใจ พร้อมเรียนรู้และตั้งใจทำงานร่วมกับทีม",
  },
  {
    question: "มีค่าตอบแทนหรือไม่?",
    answer: "มีค่าตอบแทนให้เดือนละ 3,000 บาท ตลอดระยะเวลาการเข้าร่วมโครงการ",
  },
  {
    question: "ต้องทำงานที่ไหน / ออนไลน์ได้ไหม?",
    answer:
      "สามารถทำงานออนไลน์ได้ โดยการประชุมจะขึ้นอยู่กับการนัดหมายและความสะดวกของแต่ละทีม ซึ่งอาจเป็นได้ทั้งรูปแบบออนไลน์และออนไซต์",
  },
  {
    question: "สมัครได้ปีไหนบ้าง / รับรอบละกี่คน?",
    answer:
      "เปิดรับสมัครนักศึกษาทุกชั้นปี โดยพิจารณาจากความรู้และความสนใจในสายงานที่สมัคร รับสมัครสายงานละ 1–2 คนต่อรอบ",
  },
];

// Figma 4:8889 — overridden by Strapi `isap.cta_subheading`.
export const CTA_SUBHEADING = "เปิดรับสมัครรอบถัดไป [วันที่] · ปิดรับ [วันที่]";

/* ------------------------------------------------------------------ */
/* Normalisers                                                          */
/* ------------------------------------------------------------------ */

/**
 * The Figma fallback copy still contains "[X]"-style blanks. Never show those publicly:
 * drop such entries until real content is entered in Strapi.
 */
const isFilled = (entry) => !/\[[^\]]+\]/.test(JSON.stringify(Object.values(entry)));
const known = (v) => (/\[[^\]]+\]/.test(v) ? "" : v);

const arr = (v) => (Array.isArray(v) ? v : []);
const str = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v));

/** "a, b\nc" | ["a","b"] → ["a","b","c"] */
export const splitList = (v) => {
  if (Array.isArray(v)) return v.map(str).filter(Boolean);
  return str(v)
    .split(/[\n,•]+/)
    .map((s) => s.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
};

/** Drop empty values so Strapi nulls never overwrite the built-in contact copy. */
export function cleanContact(contact) {
  if (!contact || typeof contact !== "object") return null;
  const out = {};
  Object.entries(contact).forEach(([k, v]) => {
    if (k !== "id" && k !== "__component" && typeof v === "string" && v.trim()) out[k] = v;
  });
  return Object.keys(out).length ? out : null;
}

export function normalizeIsap(json) {
  const a = attrs(json?.data);
  const facts = arr(a.facts)
    .map((f) => ({ value: str(f?.value), label: str(f?.label) }))
    .filter((f) => f.value || f.label);
  const whatYouDo = arr(a.what_you_do)
    .map((w) => ({ title: str(w?.title), description: str(w?.description) }))
    .filter((w) => w.title);
  const requirements = arr(a.requirements)
    .map((r) => ({ title: str(r?.title), description: str(r?.description) }))
    .filter((r) => r.title);
  return {
    isOpen: typeof a.is_open === "boolean" ? a.is_open : true,
    applyUrl: str(a.apply_url) || null,
    heroImage: mediaUrl(a.hero_image, FALLBACK_HERO_IMAGE),
    facts: facts.length ? facts : FALLBACK_FACTS.filter(isFilled),
    ctaSubheading: str(a.cta_subheading) || known(CTA_SUBHEADING),
    closedTitle: str(a.closed_title) || FALLBACK_CLOSED.title,
    closedSubtitle: str(a.closed_subtitle) || FALLBACK_CLOSED.subtitle,
    whatYouDo: whatYouDo.length ? whatYouDo : FALLBACK_WHAT_YOU_DO,
    requirements: requirements.length ? requirements : FALLBACK_REQUIREMENTS.filter(isFilled),
    contact: cleanContact(a.contact),
  };
}

export function normalizeRoles(json) {
  const roles = arr(json?.data)
    .map(attrs)
    .filter((a) => a.title && a.is_open !== false)
    .sort((x, y) => (x.order ?? 0) - (y.order ?? 0))
    .map((a) => {
      const fb = FALLBACK_ROLES.find((r) => r.title.toLowerCase() === str(a.title).toLowerCase());
      const skills = splitList(a.skills);
      return {
        title: str(a.title),
        subtitle: fb?.subtitle || skills.slice(0, 2).join(" / "),
        description: str(a.description) || fb?.description || "",
        tasks: fb?.tasks || [],
        skills: skills.length ? skills : fb?.skills || [],
        niceToHave: fb?.niceToHave || [],
        slots: a.slots != null && a.slots !== "" ? `${a.slots} ตำแหน่ง` : known(META_PLACEHOLDER.slots),
        mode: str(a.work_mode) || known(META_PLACEHOLDER.mode),
        duration: str(a.duration) || known(META_PLACEHOLDER.duration),
      };
    });
  if (roles.length) return roles;
  return FALLBACK_ROLES.map((r) => ({ ...r, slots: known(r.slots), mode: known(r.mode), duration: known(r.duration) }));
}

export function normalizeAlumniProjects(json) {
  const projects = arr(json?.data)
    .filter((e) => attrs(e).isap_showcase === true)
    .slice(0, 3)
    .map((e) => {
      const a = attrs(e);
      return {
        id: e?.id ?? null,
        title: str(a.name),
        meta: str(a.isap_team) || str(a.owner) || "",
        tag: str(a.tag) || str(a.category) || "",
        image: mediaUrl(a.uploadfiles, null),
      };
    })
    .filter((p) => p.title);
  return projects.length ? projects : FALLBACK_ALUMNI_PROJECTS.filter(isFilled);
}

export function normalizeStories(json) {
  const stories = arr(json?.data)
    .map(attrs)
    .filter((a) => a.quote)
    .sort((x, y) => (x.order ?? 0) - (y.order ?? 0))
    .map((a) => ({
      name: str(a.name),
      role: str(a.role),
      quote: str(a.quote),
      photo: mediaUrl(a.photo, null),
    }));
  return stories.length ? stories : FALLBACK_STORIES.filter(isFilled);
}

export function normalizeFaqs(json) {
  const faqs = arr(json?.data)
    .map(attrs)
    .filter((a) => a.question && (!a.page || a.page === "isap"))
    .sort((x, y) => (x.order ?? 0) - (y.order ?? 0))
    .map((a) => ({ question: str(a.question), answer: str(a.answer) }));
  return faqs.length ? faqs : FALLBACK_FAQS;
}
