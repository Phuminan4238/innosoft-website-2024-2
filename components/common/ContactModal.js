import { createContext, useCallback, useContext, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

/**
 * Dark "name card" contact modal (Figma: Contact · Name card overlay).
 * One component, seven copy variants. Open it from anywhere with:
 *   const { openContact } = useContactModal();
 *   openContact("design")            // built-in variant
 *   openContact("rcloud", strapiCopy) // Strapi `shared.contact-card` overrides
 */

export const CONTACT_EMAIL = "contact@innosoft.kmutt.ac.th";
export const OFFICE_ADDRESS =
  "ชั้น 11, อาคารวิศววัฒนะ, มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี 126 ถนนประชาอุทิศ แขวงบางมด เขตทุ่งครุ กรุงเทพฯ 10140";

export const CONTACT_VARIANTS = {
  // Figma 5:13386
  general: {
    eyebrow: "LET’S CONNECT",
    title: "เล่าไอเดียให้เราฟัง",
    description: "เริ่มต้นโปรเจกต์ใหม่ไปกับทีม INNOSOFT",
    email_label: "อีเมลสำหรับติดต่อ",
    side_title: "เปลี่ยนไอเดีย\nให้เป็นจริง",
    side_caption: "IDEAS INTO REALITY",
    button_label: "ส่งอีเมลหาเรา",
  },
  // Figma 26:2788 — "มีไอเดีย…" CTA
  idea: {
    eyebrow: "RCLOUD · CONTACT",
    title: "มาเริ่มต้นไอเดียของคุณกัน",
    description:
      "ไม่ว่าคุณกำลังวางแผนโปรเจกต์ใหม่ หรือมองหาพลังประมวลผลที่เหมาะสม ทีม INNOSOFT พร้อมพูดคุยและช่วยให้ไอเดียของคุณเป็นจริง",
    email_label: "สอบถามรายละเอียดการใช้งาน",
    side_title: "เปลี่ยนไอเดีย\nให้เป็นจริง",
    side_caption: "IDEAS INTO REALITY",
    button_label: "สอบถามบริการ rCloud",
  },
  // Figma 4:9870
  rcloud: {
    eyebrow: "RCLOUD · CONTACT",
    title: "เริ่มต้นใช้งาน rCloud",
    description:
      "พูดคุยกับทีม INNOSOFT เพื่อเลือกทรัพยากร CPU / GPU\nให้เหมาะกับงานของคุณ",
    email_label: "สอบถามรายละเอียดการใช้งาน",
    side_title: "พลังประมวลผล\nเพื่องานของคุณ",
    side_caption: "HIGH PERFORMANCE COMPUTING",
    button_label: "สอบถามบริการ rCloud",
  },
  // Figma 4:10078
  design: {
    eyebrow: "DESIGN · CONTACT",
    title: "ต่อยอดภาพในหัวให้เป็นจริง",
    description:
      "เล่าไอเดียให้ทีม INNOSOFT ช่วยออกแบบ UX/UI\nที่เข้าใจผู้ใช้และตอบโจทย์ธุรกิจของคุณ",
    email_label: "ปรึกษางานออกแบบ UX/UI",
    side_title: "จากภาพในหัว\nสู่ดีไซน์ที่ใช่",
    side_caption: "DESIGN FOR PEOPLE",
    button_label: "ปรึกษางานออกแบบ",
  },
  // Figma 4:10286
  development: {
    eyebrow: "DEVELOPMENT · CONTACT",
    title: "เล่าโจทย์ที่อยากให้เราพัฒนา",
    description:
      "พูดคุยกับทีม INNOSOFT เพื่อพัฒนาซอฟต์แวร์\nและแอปพลิเคชันให้ตอบโจทย์การทำงานของคุณ",
    email_label: "ปรึกษางานพัฒนาซอฟต์แวร์",
    side_title: "เปลี่ยนโจทย์\nเป็นซอฟต์แวร์",
    side_caption: "BUILT FOR YOUR BUSINESS",
    button_label: "เล่าโปรเจกต์ของคุณ",
  },
  // Figma 4:10494
  training: {
    eyebrow: "TRAINING · CONTACT",
    title: "เติมความรู้ให้ก้าวไปอีกขั้น",
    description:
      "พูดคุยกับทีม INNOSOFT เพื่อเลือกหลักสูตรเทคโนโลยี\nที่ช่วยต่อยอดทักษะของคุณและทีมงาน",
    email_label: "สอบถามหลักสูตรและการจัดอบรม",
    side_title: "ต่อยอดทักษะ\nก้าวทันเทคโนโลยี",
    side_caption: "LEARN. GROW. GO FURTHER.",
    button_label: "วางแผนการอบรมกับเรา",
  },
  // Figma 21:3737
  isap: {
    eyebrow: "LET’S CONNECT",
    title: "มีคำถามเกี่ยวกับ ISAP?",
    description:
      "พูดคุยกับทีม INNOSOFT เพื่อสอบถามรายละเอียดเพิ่มเติมเกี่ยวกับโครงการ การสมัคร\nและโอกาสในการร่วมงานกับเรา",
    email_label: "อีเมลสำหรับติดต่อ",
    side_title: "มาร่วมเติบโต\nไปกับเรา",
    side_caption: "YOUR NEXT STEP STARTS HERE",
    button_label: "ส่งอีเมลหาเรา",
  },
};

/** Map a Strapi service category ("rCloud", "Design", …) to a variant key. */
export const variantForCategory = (category) => {
  const key = String(category || "").toLowerCase();
  return CONTACT_VARIANTS[key] ? key : "general";
};

const ContactModalContext = createContext({ openContact: () => {}, closeContact: () => {} });
export const useContactModal = () => useContext(ContactModalContext);

export function ContactModalProvider({ children }) {
  const [state, setState] = useState({ open: false, variant: "general", overrides: null });

  const openContact = useCallback((variant = "general", overrides = null) => {
    setState({ open: true, variant: CONTACT_VARIANTS[variant] ? variant : "general", overrides });
  }, []);
  const closeContact = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <ContactModalContext.Provider value={{ openContact, closeContact }}>
      {children}
      <ContactModal
        open={state.open}
        onClose={closeContact}
        variant={state.variant}
        overrides={state.overrides}
      />
    </ContactModalContext.Provider>
  );
}

const lines = (text) =>
  String(text || "")
    .split("\n")
    .map((l, i, arr) => (
      <span key={i}>
        {l}
        {i < arr.length - 1 && <br />}
      </span>
    ));

export default function ContactModal({ open, onClose, variant = "general", overrides }) {
  const base = CONTACT_VARIANTS[variant] || CONTACT_VARIANTS.general;
  // Strapi overrides win only where they are filled in.
  const copy = { ...base };
  if (overrides) {
    Object.entries(overrides).forEach(([k, v]) => {
      if (v && k in base) copy[k] = v;
    });
  }
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[INNOSOFT] ${copy.title}`
  )}`;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-neutral-1000/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
        <DialogPanel className="relative flex w-full max-w-[900px] flex-col overflow-hidden rounded-xl bg-secondary-800 shadow-center md:h-[520px] md:flex-row">
          {/* Identity panel */}
          <div className="relative h-[220px] shrink-0 overflow-hidden bg-secondary-900 md:h-full md:w-[280px]">
            <img
              src="/img/contact/warm-glow.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-[-120px] top-[30px] h-[456px] w-[552px] max-w-none"
            />
            <img
              src="/img/contact/network.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-[-450px] top-[40px] h-[510px] w-[864px] max-w-none"
            />
            <div className="absolute left-8 top-10 flex w-[216px] flex-col gap-2">
              <p className="text-h5 font-bold text-white">INNOSOFT</p>
              <p className="text-label font-medium text-neutral-300">KMUTT</p>
            </div>
            <div className="absolute bottom-8 left-8 flex w-[216px] flex-col gap-3 md:bottom-auto md:top-[358px] md:gap-6">
              <p className="text-h4 font-bold text-white">{lines(copy.side_title)}</p>
              <p className="text-micro text-primary-300">{copy.side_caption}</p>
            </div>
          </div>

          {/* Contact details */}
          <div className="relative flex flex-1 flex-col justify-between gap-8 px-6 pb-8 pt-8 md:px-8 md:pb-11">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-5 pr-12">
                <p className="text-label font-medium text-primary-300">{copy.eyebrow}</p>
                <div className="flex flex-col gap-2">
                  <DialogTitle className="text-h3 font-bold text-white">{copy.title}</DialogTitle>
                  <p className="text-body text-secondary-200">{lines(copy.description)}</p>
                </div>
              </div>
              <a href={mailto} className="flex flex-col gap-2 text-left">
                <span className="text-label font-medium text-secondary-100">{copy.email_label}</span>
                <span className="break-all text-h6 font-bold text-white">{CONTACT_EMAIL}</span>
              </a>
              <div className="h-px w-full bg-neutral-700" />
              <div className="flex flex-col gap-2 text-label">
                <p className="font-medium text-secondary-100">แวะมาหาเรา</p>
                <p className="text-body-sm text-secondary-200">{OFFICE_ADDRESS}</p>
              </div>
            </div>
            <a
              href={mailto}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-primary-500 px-5 py-3 text-h6 font-bold text-white transition-colors hover:bg-primary-600"
            >
              {copy.button_label}
              <img src="/img/icons/arrow-small-right.svg" alt="" width={24} height={24} />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิด"
              className="absolute right-[30px] top-[30px] flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            >
              <img src="/img/icons/close.svg" alt="" width={24} height={24} />
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
