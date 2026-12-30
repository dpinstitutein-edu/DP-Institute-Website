import { site } from "@/lib/site";
import { Icon } from "./icons";

/** Slim contact strip above the header. Only shows contact details, never unverified notices. */
export function AnnouncementBar() {
  return (
    <div className="bg-navy text-sm text-white">
      <div className="mx-auto flex max-w-[78rem] flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 sm:justify-between sm:px-6">
        <p className="flex items-center gap-2 text-slate-200">
          <Icon name="clock" className="size-4 text-accent" />
          {site.contact.hours}
        </p>
        <p className="flex items-center gap-5">
          <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 font-semibold hover:text-accent">
            <Icon name="phone" className="size-4 text-accent" />
            {site.contact.phone}
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            className="hidden items-center gap-2 text-slate-200 hover:text-accent md:inline-flex"
          >
            <Icon name="mail" className="size-4 text-accent" />
            {site.contact.email}
          </a>
        </p>
      </div>
    </div>
  );
}
