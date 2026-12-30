import Link from "next/link";
import Logo from "@/components/common/Logo";
import Btn from "@/components/common/Btn";
import { CONTACT_EMAIL } from "@/components/common/ContactModal";

const EXPLORE = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Projects", href: "/project" },
  { label: "Team", href: "/teams" },
  { label: "Blog", href: "/blog" },
];

/** Figma: Footer (11:3693). */
export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 pb-8 pt-16 md:px-page">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div>
            <Logo />
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:gap-10">
            <div className="flex flex-col items-start gap-3 lg:w-[180px]">
              <p className="text-body font-semibold">Explore</p>
              {EXPLORE.map((l) => (
                <Link key={l.href} href={l.href} className="text-body font-medium hover:text-primary-500">
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col items-start gap-3 lg:w-[200px]">
              <p className="text-body font-semibold">For students</p>
              <Btn href="/isap" variant="soft" size="sm">
                Get to know ISAP
              </Btn>
            </div>
            <div className="flex flex-col items-start gap-4 text-body sm:col-span-2 lg:w-[377px]">
              <p className="font-semibold">Get in touch</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium hover:text-primary-500">
                {CONTACT_EMAIL}
              </a>
              {/* TODO(content): phone number and social icons are placeholders in Figma ("[Phone number]", "[Social icon]"). */}
              <p className="font-medium">
                ชั้น 11, อาคารวิศววัฒนะ,
                <br />
                มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี 126
                <br />
                ถนนประชาอุทิศ แขวงบางมด เขตทุ่งครุ กรุงเทพฯ 10140
              </p>
            </div>
          </div>
        </div>
        <div className="h-px w-full bg-neutral-300" />
        <div className="flex flex-col gap-3 text-body-sm sm:flex-row sm:gap-[60px]">
          <p>Copyright © {new Date().getFullYear()}. All Rights Reserved.</p>
          {/* TODO(content): link targets for Terms and Privacy pages are not defined in the design. */}
          <span>Terms and Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
