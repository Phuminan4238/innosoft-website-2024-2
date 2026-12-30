/**
 * Figma copy for the four service rows on /service (4:9672, 4:9717, 4:9761, 4:9805).
 * Used whole when Strapi has no services, and per-field when a Strapi entry is
 * missing the newer fields (headline, cta_label) or its image.
 */
export const SERVICE_FALLBACKS = {
  rcloud: {
    topic: "rCloud",
    category: "rCloud",
    headline: "พลังประมวลผลสูง\nเพื่องานของคุณ",
    content:
      "rCloud ให้บริการทรัพยากรประมวลผลประสิทธิภาพสูง (High Performance Computing: HPC) ทั้ง CPU และ GPU สำหรับงานที่ต้องใช้พลังประมวลผลขั้นสูง ไม่ว่าจะเป็นการวิจัย การวิเคราะห์ข้อมูล หรือการพัฒนาโครงการที่มีความซับซ้อน\n\nรองรับการใช้งานสำหรับนักศึกษา อาจารย์ บุคลากร และหน่วยงานภายนอกที่ต้องการทรัพยากรคอมพิวเตอร์ประสิทธิภาพสูง",
    image: "/img/services/rcloud.jpg",
    ctaLabel: "สนใจใช้งาน rCloud?",
  },
  design: {
    topic: "Design",
    category: "Design",
    headline: "ออกแบบประสบการณ์ดิจิทัลที่เข้าใจผู้ใช้งาน",
    content:
      "เราออกแบบ UX/UI โดยให้ความสำคัญกับความต้องการและพฤติกรรมของผู้ใช้งาน ตั้งแต่การศึกษากลุ่มเป้าหมาย วางโครงสร้างข้อมูล ออกแบบหน้าจอและต้นแบบการใช้งาน ไปจนถึงการทดสอบและปรับปรุงประสบการณ์ให้ดียิ่งขึ้น\n\nทุกการออกแบบคำนึงถึงความง่ายในการใช้งานและการรองรับอุปกรณ์ที่หลากหลาย เพื่อให้ผู้ใช้งานได้รับประสบการณ์ที่ดีในทุกแพลตฟอร์ม",
    image: "/img/services/design.jpg",
    ctaLabel: "ให้เราช่วยต่อยอดภาพในหัว",
  },
  development: {
    topic: "Development",
    category: "Development",
    headline: "พัฒนาซอฟต์แวร์\nที่ตอบโจทย์การทำงานของคุณ",
    content:
      "เราพัฒนาซอฟต์แวร์และแอปพลิเคชันที่ออกแบบให้เหมาะกับความต้องการของแต่ละองค์กร โดยทีมงานผู้มีประสบการณ์ ตั้งแต่การวิเคราะห์ความต้องการไปจนถึงการพัฒนาโซลูชันที่มีประสิทธิภาพ รองรับการขยายตัว และช่วยให้กระบวนการทำงานสะดวกและคล่องตัวยิ่งขึ้น",
    image: "/img/services/development.jpg",
    ctaLabel: "มีโจทย์ให้เราพัฒนา",
  },
  training: {
    topic: "Training",
    category: "Training",
    headline: "ต่อยอดทักษะ ก้าวทันโลกเทคโนโลยี",
    content:
      "เสริมศักยภาพให้ทีมงานด้วยหลักสูตรอบรมด้านเทคโนโลยีที่หลากหลาย ครอบคลุมทั้งการพัฒนาซอฟต์แวร์ วิทยาศาสตร์ข้อมูล วิศวกรรมข้อมูล และการกำกับดูแลข้อมูล ออกแบบมาเพื่อเพิ่มพูนความรู้ พัฒนาทักษะการทำงาน และเตรียมความพร้อมให้บุคลากรสามารถนำเทคโนโลยีไปประยุกต์ใช้ได้อย่างมีประสิทธิภาพ",
    image: "/img/services/training.jpg",
    ctaLabel: "เติมความรู้ให้ก้าวไปอีกขั้น",
  },
};

export const SERVICE_ORDER = ["rcloud", "design", "development", "training"];

export const DEFAULT_SERVICES = SERVICE_ORDER.map((key) => ({
  id: key,
  ...SERVICE_FALLBACKS[key],
  contact: null,
}));
