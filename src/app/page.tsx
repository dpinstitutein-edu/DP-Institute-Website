import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { courseImage, images } from "@/lib/images";
import { admissionSteps, approach, courses, faculty, faqs, site } from "@/lib/site";
import {
  ButtonLink,
  Container,
  CtaBand,
  FaqList,
  PhotoCourseCard,
  SectionHeading,
} from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import {
  Float,
  ImageCycle,
  Marquee,
  MosaicTile,
  PopIn,
  Reveal,
  RotatingWords,
  SpinBadge,
  SplitWords,
  Stagger,
  StaggerItem,
  ZoomReveal,
} from "@/components/motion";

export const metadata = buildMetadata({
  title: `${site.name} — Courses, Faculty & Admissions`,
  description: site.description,
  path: "/",
});

const finderIcons: IconName[] = ["cap", "book", "target", "chat"];
const approachIcons: IconName[] = ["book", "target", "chat", "chart"];

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero: multi-photo mosaic with slideshows, rotating headline, spinning badge ───────── */}
      <section className="relative overflow-hidden bg-white pb-36 pt-12 sm:pt-16 lg:pb-44">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_75%_35%,black,transparent)]" />
        <div aria-hidden="true" className="aurora pointer-events-none absolute -left-40 top-0 size-[28rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="aurora pointer-events-none absolute -right-32 top-20 size-[30rem] rounded-full bg-navy/[0.07] blur-3xl" />

        <Container className="relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <PopIn delay={0.1}>
              <p className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-4 py-2 font-ui text-sm font-semibold text-accent-600 ring-1 ring-accent/25">
                <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-accent" />
                Your Dream. Our Mission.
              </p>
            </PopIn>
            <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.04] text-navy sm:text-6xl xl:text-[4.2rem]">
              <SplitWords text="Smarter learning." delay={0.25} className="block" />
              <SplitWords text="Stronger futures." delay={0.6} className="block !text-accent" />
            </h1>
            <Reveal delay={1.0} y={16}>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-xl font-bold text-navy sm:text-2xl">
                Get ready for
                <RotatingWords
                  words={["board exams", "competitive exams", "strong foundations", "doubt-free study"]}
                  className="rounded-xl bg-navy px-4 py-1.5 text-white shadow-lg shadow-navy/20"
                />
              </p>
              <p className="mt-5 max-w-lg text-lg text-muted">
                Clear teaching, regular practice and honest feedback — everything a student and
                a parent need to stay on track, in one place.
              </p>
            </Reveal>
            <Reveal delay={1.2} y={18}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/courses">
                  Explore Courses <Icon name="arrow" className="size-4" />
                </ButtonLink>
                <ButtonLink href="/admissions#enquiry" variant="outline">
                  Enquire Now
                </ButtonLink>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-navy">
                {["Concept-first teaching", "Regular practice & tests", "Doubt support"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full bg-accent text-navy">
                      <Icon name="check" className="size-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Photo mosaic — free stand-ins, swap in /src/lib/images.ts */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <Float y={14} duration={7}>
              <div aria-hidden="true" className="absolute -right-6 top-10 size-72 rounded-full bg-accent/15 sm:size-96" />
            </Float>
            <Float y={10} duration={6} delay={0.8}>
              <div aria-hidden="true" className="absolute -left-8 bottom-4 size-40 rounded-full border-[14px] border-navy/10" />
            </Float>
            <div className="relative grid h-[28rem] grid-cols-6 grid-rows-6 gap-3 sm:h-[34rem] sm:gap-4">
              <MosaicTile delay={0.3} drift={8} className="relative col-span-3 row-span-4">
                <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-tl-[5rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                  <ImageCycle
                    srcs={[images.hero, images.focus, images.groupStudy]}
                    alt="Students learning together"
                    sizes="(min-width: 1024px) 280px, 46vw"
                    priority
                    interval={4200}
                  />
                </div>
              </MosaicTile>
              <MosaicTile delay={0.5} drift={6} className="relative col-span-3 row-span-3">
                <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-tr-[4rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                  <Image src={images.classroom} alt="A teacher explaining to a class" fill sizes="(min-width: 1024px) 280px, 46vw" className="object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                </div>
              </MosaicTile>
              <MosaicTile delay={0.7} drift={5} className="relative col-span-3 row-span-2">
                <div className="relative size-full overflow-hidden rounded-[1.5rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                  <Image src={images.young} alt="Young students working on a project" fill sizes="(min-width: 1024px) 280px, 46vw" className="object-cover" />
                </div>
              </MosaicTile>
              <MosaicTile delay={0.9} drift={9} className="relative col-span-3 row-span-3">
                <div className="relative size-full overflow-hidden rounded-[1.5rem] rounded-br-[4rem] shadow-2xl shadow-navy/25 ring-4 ring-white">
                  <ImageCycle
                    srcs={[images.writing, images.teaching, images.notebooks]}
                    alt="Students studying and taking notes"
                    sizes="(min-width: 1024px) 280px, 46vw"
                    interval={3400}
                    startAt={1}
                  />
                </div>
              </MosaicTile>
            </div>

            <PopIn delay={1.4} className="absolute -left-3 top-[38%] z-10 text-white sm:-left-8">
              <SpinBadge className="size-24 rounded-full bg-navy p-1 shadow-xl shadow-navy/30 ring-4 ring-white sm:size-32" />
            </PopIn>

            <PopIn delay={1.6} className="absolute -right-2 -top-5 z-10 sm:-right-5">
              <Float y={10} duration={5} delay={0.4}>
                <div className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl shadow-navy/20 ring-1 ring-line">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-navy">
                    <Icon name="chat" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold text-navy">Doubt support</span>
                    <span className="block text-xs text-muted">Ask, understand, move on</span>
                  </span>
                </div>
              </Float>
            </PopIn>

            <PopIn delay={1.8} className="absolute -bottom-6 right-4 z-10 sm:right-10">
              <Float y={9} duration={4.5} delay={1}>
                <div className="flex items-center gap-3 rounded-2xl bg-navy p-3 pr-5 text-white shadow-xl shadow-navy/30 ring-4 ring-white">
                  <span className="grid size-11 place-items-center rounded-xl bg-white/15 text-accent">
                    <Icon name="chart" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold">Regular tests</span>
                    <span className="block text-xs text-slate-300">Know where to focus</span>
                  </span>
                </div>
              </Float>
            </PopIn>
          </div>
        </Container>
      </section>

      {/* ───────── Program finder: overlaps the hero ───────── */}
      <section className="relative z-10 -mt-24 lg:-mt-28">
        <Container>
          <Reveal y={40} delay={0.1} className="rounded-[2rem] bg-white p-4 shadow-2xl shadow-navy/15 ring-1 ring-line sm:p-6">
            <div className="flex flex-col gap-1 px-2 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Find your program</h2>
              <p className="text-sm text-muted">Pick the stage that fits the student.</p>
            </div>
            <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
              {courses.map((c, i) => (
                <StaggerItem as="li" key={c.slug}>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="group flex h-full items-center gap-4 rounded-2xl bg-soft p-4 transition-all hover:-translate-y-1 hover:bg-navy hover:shadow-xl hover:shadow-navy/20"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-accent-600 shadow-sm transition-colors group-hover:bg-accent group-hover:text-navy">
                      <Icon name={finderIcons[i % 4]} className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[0.95rem] font-bold leading-tight text-navy group-hover:text-white">
                        {c.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted group-hover:text-slate-300">{c.level}</span>
                    </span>
                    <Icon name="arrow" className="size-4 shrink-0 text-navy/50 transition-all group-hover:translate-x-1 group-hover:text-accent" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </Container>
      </section>

      {/* Subjects marquee */}
      <section className="pt-16">
        <Marquee
          items={[
            "Mathematics",
            "Science",
            "Physics",
            "Chemistry",
            "Biology",
            "English",
            "Board exams",
            "Competitive exams",
            "Doubt classes",
            "Regular tests",
          ]}
        />
      </section>

      {/* ───────── AEO / GEO answer-first block, with photo ───────── */}
      <section className="py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 size-full rounded-[2rem] bg-accent" />
            <div aria-hidden="true" className="dot-grid absolute -right-6 -top-6 size-32" />
            <ZoomReveal from="left" className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-xl shadow-navy/15">
              <Image
                src={images.classroom}
                alt="Students working at their desks in a classroom"
                fill
                sizes="(min-width: 1024px) 600px, 92vw"
                className="object-cover"
              />
            </ZoomReveal>
          </div>
          <div>
            <SectionHeading eyebrow="About us" title={`What is ${site.name}?`} />
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg text-foreground">
                {site.name} is an education institute in {site.contact.address.locality} that
                offers structured academic programs, experienced faculty and personal doubt
                support for school and competitive-exam learners. Parents and students can
                compare programs online and send an admission enquiry in a few minutes.
              </p>
            </Reveal>
            <Stagger as="dl" className="mt-8 space-y-3" stagger={0.1}>
              {(
                [
                  ["Programs", "School, board-exam and competitive-exam preparation", "cap"],
                  ["Support", "Regular practice, tests and doubt-clearing sessions", "chat"],
                  ["Hours", site.contact.hours, "clock"],
                ] as [string, string, IconName][]
              ).map(([t, d, ic]) => (
                <StaggerItem key={t} className="flex items-center gap-4 rounded-2xl bg-soft p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-accent">
                    <Icon name={ic} className="size-5" />
                  </span>
                  <div>
                    <dt className="font-display font-bold text-navy">{t}</dt>
                    <dd className="text-sm text-muted">{d}</dd>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ───────── Programs ───────── */}
      <section className="bg-soft py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Programs"
              title="Our popular courses"
              intro="From school foundations to board and competitive-exam preparation."
            />
            <Reveal>
              <ButtonLink href="/courses" variant="outline">
                View all courses <Icon name="arrow" className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <StaggerItem key={c.slug}>
                <PhotoCourseCard course={c} image={courseImage(c.slug)} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ───────── Why choose: bento ───────── */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Learning approach"
            title={`Why choose ${site.name}?`}
            intro="Four simple habits that turn effort into understanding."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
            <ZoomReveal className="relative min-h-72 overflow-hidden rounded-[2rem] lg:row-span-2">
              <Image
                src={images.notebooks}
                alt="Open notebooks and study materials on a desk"
                fill
                sizes="(min-width: 1024px) 400px, 92vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display text-2xl font-extrabold leading-tight text-white">
                  Understanding first. Marks follow.
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  Every lesson starts with why a method works.
                </p>
              </div>
            </ZoomReveal>
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:row-span-2" stagger={0.12}>
              {approach.map((a, i) => (
                <StaggerItem
                  key={a.title}
                  className={`group rounded-[2rem] p-7 transition-all hover:-translate-y-1.5 hover:shadow-2xl ${
                    i === 0 || i === 3
                      ? "bg-navy text-white hover:shadow-navy/30"
                      : "bg-soft ring-1 ring-line hover:shadow-navy/10"
                  }`}
                >
                  <span
                    className={`grid size-14 place-items-center rounded-2xl transition-transform group-hover:rotate-6 ${
                      i === 0 || i === 3 ? "bg-accent text-navy" : "bg-navy text-accent"
                    }`}
                  >
                    <Icon name={approachIcons[i % 4]} className="size-7" />
                  </span>
                  <h3 className={`mt-6 text-xl font-extrabold ${i === 0 || i === 3 ? "!text-white" : ""}`}>
                    {a.title}
                  </h3>
                  <p className={`mt-2 ${i === 0 || i === 3 ? "text-slate-300" : "text-muted"}`}>{a.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ───────── Faculty ───────── */}
      <section className="bg-navy py-24">
        <Container>
          <SectionHeading
            light
            eyebrow="Faculty"
            title="Learn with our faculty"
            intro="Teachers who explain clearly and follow each student's progress."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {faculty.map((f) => (
              <StaggerItem
                as="article"
                key={f.slug}
                className="group rounded-[2rem] bg-white/[0.07] p-7 ring-1 ring-white/15 backdrop-blur transition-all hover:-translate-y-1.5 hover:bg-white/[0.12]"
              >
                <div
                  aria-hidden="true"
                  className="grid size-24 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-600 font-display text-4xl font-extrabold text-navy ring-4 ring-white/20 transition-transform group-hover:scale-105"
                >
                  {f.subjects[0]?.[0]}
                </div>
                <h3 className="mt-6 text-2xl font-extrabold !text-white">{f.name}</h3>
                <p className="mt-1 font-ui text-sm font-semibold text-accent">{f.role}</p>
                <p className="mt-3 text-slate-300">{f.bio}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10">
            <ButtonLink href="/faculty" variant="ghost">
              Meet the faculty <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* ───────── Admission process: a true sequence, so numbered ───────── */}
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Admissions"
              title="How admission works"
              intro="Four clear steps from first enquiry to confirmed seat."
            />
            <ZoomReveal className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-navy/15 lg:block">
              <Image src={images.writing} alt="A student writing notes at a desk" fill sizes="480px" className="object-cover" />
            </ZoomReveal>
            <Reveal delay={0.1} className="mt-8">
              <ButtonLink href="/admissions#enquiry">Start your enquiry</ButtonLink>
            </Reveal>
          </div>
          <Stagger as="ol" stagger={0.18} className="relative space-y-5 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-accent before:to-navy/10">
            {admissionSteps.map((s, i) => (
              <StaggerItem as="li" key={s.title} className="relative flex gap-6 rounded-3xl bg-soft p-6 ring-1 ring-line transition-all hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-navy/10">
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-accent font-display text-2xl font-extrabold text-navy ring-8 ring-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-1.5 text-muted">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ───────── FAQs ───────── */}
      <section className="bg-soft py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Questions parents and students ask" intro="Short, direct answers. Can't find yours? Ask the team." />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/faqs" variant="secondary">
                See all FAQs
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact us
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <FaqList items={faqs.slice(0, 5)} />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
