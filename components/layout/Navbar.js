import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Logo from "@/components/common/Logo";
import Btn from "@/components/common/Btn";
import { useContactModal } from "@/components/common/ContactModal";

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Projects", href: "/project" },
  { label: "Team", href: "/teams" },
];

/** Figma: Navbar (11:3658). Sticky, white, faint drop shadow. */
export default function NavBar() {
  const router = useRouter();
  const { openContact } = useContactModal();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [router.asPath]);

  const isActive = (href) => router.pathname === href || router.pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-nav">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-5 md:px-page">
        <Logo />

        <div className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-body font-medium transition-colors hover:text-primary-500 ${
                isActive(l.href) ? "text-primary-500" : "text-neutral-1000"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Btn href="/isap" variant="soft" size="sm">
            ISAP
          </Btn>
        </div>

        <div className="flex items-center gap-3">
          <Btn
            variant="primary"
            className="px-[15px] py-[5px] text-body font-semibold"
            size="none"
            onClick={() => openContact("general")}
          >
            Contact Us
          </Btn>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-neutral-1000 hover:bg-secondary-100 lg:hidden"
            aria-label="Open main menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 17 14" fill="none" aria-hidden="true">
              <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-secondary-200 bg-white px-4 pb-4 lg:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block rounded-lg px-3 py-2 text-body font-medium ${
                    isActive(l.href) ? "text-primary-500" : "text-neutral-1000"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="px-3 pt-2">
              <Btn href="/isap" variant="soft" size="sm">
                ISAP
              </Btn>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
