import Link from "next/link";
import { nav, site } from "@/lib/site";
import { MobileNav } from "./MobileNav";
import { HeaderShell, NavLinks } from "./motion";
import { Logo } from "./Logo";

export function Header() {
  return (
    <HeaderShell>
      <div className="mx-auto flex h-20 max-w-[78rem] items-center justify-between gap-4 px-4 sm:px-6">
        <Logo size={68} />
        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks items={nav} />
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.contact.phoneHref}
            className="hidden text-sm font-semibold text-navy xl:inline"
          >
            {site.contact.phone}
          </a>
          <Link
            href="/admissions#enquiry"
            className="hidden min-h-11 items-center rounded-full bg-accent px-6 font-ui text-sm font-semibold text-navy shadow-md shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600 sm:inline-flex"
          >
            Enquire Now
          </Link>
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  );
}
