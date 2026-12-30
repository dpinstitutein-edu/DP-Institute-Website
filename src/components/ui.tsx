import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { Icon } from "./icons";
import { Float, ImageCycle, MosaicTile, PopIn, Reveal, SpinBadge, Tilt } from "./motion";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";
import { images } from "@/lib/images";
import type { Course } from "@/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-[78rem] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`flex items-center gap-3 font-ui text-sm font-semibold text-accent-600 ${
            center ? "justify-center" : ""
          }`}
        >
          <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-accent" />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 text-3xl font-extrabold sm:text-[2.6rem] ${light ? "!text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-slate-300" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
}) {
  const styles = {
    primary:
      "bg-accent text-navy shadow-lg shadow-accent/30 hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-accent/50",
    secondary: "bg-navy text-white shadow-lg shadow-navy/25 hover:-translate-y-0.5 hover:bg-navy-700",
    ghost: "border border-white/40 text-white hover:border-white hover:bg-white/10",
    outline: "border-2 border-navy/20 bg-white text-navy hover:border-navy hover:bg-soft",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 font-ui text-[0.95rem] font-semibold transition-all ${styles}`}
    >
      {children}
    </Link>
  );
}

/** Picks other photos to pair with the page's main image, the same way every time for a given page. */
function supportImages(main: string, seed: string) {
  const pool = Object.values(images).filter((src) => src !== main);
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: 6 }, (_, i) => pool[(h + i) % pool.length]);
}

/** White page header with a multi-photo mosaic — shared by every inner page. */
export function PageHero({
  title,
  intro,
  crumbs,
  image = images.groupStudy,
}: {
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  image?: string;
}) {
  const support = supportImages(image, title);
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs])} />
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_40%,black,transparent)]" />
      <div aria-hidden="true" className="aurora pointer-events-none absolute -left-32 -top-32 size-[26rem] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden="true" className="aurora pointer-events-none absolute -right-24 top-0 size-[24rem] rounded-full bg-navy/[0.06] blur-3xl" />
      <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-navy hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-accent">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="hover:text-navy hover:underline">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Reveal delay={0.05}>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold text-navy sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>
          </Reveal>
          <Reveal delay={0.3} x={-30} y={0}>
            <div aria-hidden="true" className="mt-7 h-1.5 w-24 rounded-full bg-accent" />
          </Reveal>
        </div>

        {/* Mosaic: one slideshow tile, one still, one more slideshow — same language as the homepage hero */}
        <div className="relative hidden lg:block">
          <div className="grid h-[22rem] grid-cols-5 grid-rows-4 gap-3">
            <MosaicTile delay={0.2} drift={6} className="relative col-span-3 row-span-4">
              <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-tl-[4rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                <ImageCycle srcs={[image, ...support.slice(0, 2)]} sizes="320px" priority interval={4200} />
              </div>
            </MosaicTile>
            <MosaicTile delay={0.4} drift={5} className="relative col-span-2 row-span-2">
              <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-tr-[3rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                <Image src={support[2]} alt="" fill sizes="220px" className="object-cover" />
              </div>
            </MosaicTile>
            <MosaicTile delay={0.6} drift={7} className="relative col-span-2 row-span-2">
              <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-br-[3rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                <ImageCycle srcs={support.slice(3, 6)} sizes="220px" interval={3400} startAt={1} />
              </div>
            </MosaicTile>
          </div>
          <PopIn delay={1} className="absolute -left-8 bottom-6 z-10 text-white">
            <SpinBadge className="size-24 rounded-full bg-navy p-1 shadow-xl shadow-navy/30 ring-4 ring-white" />
          </PopIn>
          <PopIn delay={1.2} className="absolute -right-3 -top-4 z-10">
            <Float y={10} duration={5}>
              <div className="size-12 rounded-full bg-accent shadow-lg shadow-accent/40" />
            </Float>
          </PopIn>
        </div>
      </Container>
    </section>
  );
}

export function FaqList({
  items,
  withSchema = true,
}: {
  items: { q: string; a: string }[];
  withSchema?: boolean;
}) {
  return (
    <div className="space-y-3">
      {withSchema && <JsonLd data={faqSchema(items)} />}
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border border-line bg-white px-5 transition-all open:border-accent/60 open:shadow-lg open:shadow-navy/5"
        >
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left font-semibold text-navy">
            <h3 className="text-base font-bold">{f.q}</h3>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-soft text-navy transition-colors group-open:bg-accent">
              <svg className="faq-chevron size-4 transition-transform" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="pb-5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

const tones = [
  "bg-accent-50 text-accent-600",
  "bg-navy-50 text-navy",
  "bg-accent-50 text-accent-600",
  "bg-navy-50 text-navy",
];
const toneIcons = ["cap", "book", "target", "chat"] as const;

/** Compact icon card (used for small lists). */
export function CourseCard({ course, index }: { course: Course; index?: number }) {
  const t = (index ?? course.slug.length) % 4;
  return (
    <article className="group relative flex flex-col rounded-3xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-navy/10">
      <span className={`grid size-12 place-items-center rounded-2xl ${tones[t]}`}>
        <Icon name={toneIcons[t]} className="size-6" />
      </span>
      <h3 className="mt-4 text-xl font-bold">
        <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
          {course.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-muted">{course.level}</p>
      <p className="mt-3 flex-1 text-foreground">{course.summary}</p>
    </article>
  );
}

/** Course card with a large photo — homepage and courses page. */
export function PhotoCourseCard({ course, image }: { course: Course; image: string }) {
  return (
    <Tilt className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-lg shadow-navy/5 ring-1 ring-line transition-shadow hover:shadow-2xl hover:shadow-navy/15">
        <div className="relative aspect-[4/3] overflow-hidden bg-soft">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-ui text-xs font-semibold text-navy">
            {course.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl font-extrabold">
            <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
              {course.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm font-medium text-muted">{course.level}</p>
          <p className="mt-3 flex-1 text-sm text-foreground">{course.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-ui text-sm font-semibold text-accent-600">
            Learn more
            <span className="grid size-7 place-items-center rounded-full bg-accent text-navy transition-transform group-hover:translate-x-1">
              <Icon name="arrow" className="size-3.5" />
            </span>
          </span>
        </div>
      </article>
    </Tilt>
  );
}

export function CtaBand() {
  return (
    <section className="mt-24">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2.25rem] bg-navy px-6 py-16 text-center sm:px-14 sm:py-20">
          <Image
            src={images.teaching}
            alt=""
            fill
            sizes="1200px"
            className="-z-20 object-cover opacity-25"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/90 to-navy-700/80" />
          <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 -z-10 opacity-60" />
          <Float y={24} duration={7} className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2">
            <div className="size-96 rounded-full bg-accent/35 blur-3xl" />
          </Float>
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold !text-white sm:text-5xl">
            Ready to take the next step?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-200">
            Tell us what the student is preparing for. The team will share program details,
            eligibility and the admission process.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/admissions#enquiry">Enquire Now</ButtonLink>
            <ButtonLink href="/courses" variant="ghost">
              Explore Courses
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
