import Link from "next/link";

/** innosoft wordmark (Figma: logo vectors + "inno"/"soft" text). */
export default function Logo({ className = "" }) {
  return (
    <Link href="/" aria-label="Innosoft home" className={`relative inline-flex h-[45px] items-center ${className}`}>
      <span className="relative block h-[45px] w-[43px] shrink-0">
        <img src="/img/brand/logo-arc.svg" alt="" className="absolute left-[0.23px] top-0 h-[44.479px] w-[42.169px] max-w-none" />
        <img src="/img/brand/logo-dot.svg" alt="" className="absolute left-0 top-[25.29px] size-[18.194px] max-w-none" />
      </span>
      <span className="ml-[17px] font-brand text-[32px] leading-none text-grey-base">
        inno<span className="text-primary-500">soft</span>
      </span>
    </Link>
  );
}
