import Link from "next/link";
import { courses, nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const a = site.contact.address;
  return (
    <footer className="mt-24 overflow-hidden rounded-t-[2.5rem] bg-navy text-slate-200">
      <div className="mx-auto grid max-w-[78rem] gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo onDark size={72} />
          <p className="mt-4 text-sm text-slate-300">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-base font-semibold text-accent">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/faqs" className="hover:text-white hover:underline">
                FAQs
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base font-semibold text-accent">Programs</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className="hover:text-white hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold text-accent">Contact</h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>
              {a.street}, {a.locality}, {a.region} {a.postalCode}
            </p>
            <p>
              <a href={site.contact.phoneHref} className="hover:text-white hover:underline">
                {site.contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.contact.email}`} className="hover:text-white hover:underline">
                {site.contact.email}
              </a>
            </p>
            <p className="text-slate-300">{site.contact.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[78rem] flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex gap-4">
            <li>
              <Link href="/privacy-policy" className="hover:text-white hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white hover:underline">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
