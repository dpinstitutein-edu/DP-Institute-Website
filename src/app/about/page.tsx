import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { approach, site } from "@/lib/site";
import { ButtonLink, Container, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";

export const metadata = buildMetadata({
  title: "About DP Institute",
  description:
    "Learn about DP Institute: our learning approach, our values and how we support students and parents from first enquiry to exam day.",
  path: "/about",
});

const values: { t: string; d: string; icon: IconName }[] = [
  { t: "Clarity", d: "We explain concepts plainly and share information honestly.", icon: "book" },
  { t: "Care", d: "Every student's progress matters, and parents stay informed.", icon: "chat" },
  { t: "Consistency", d: "Regular practice and review beat last-minute cramming.", icon: "chart" },
];

const tones = [
  "bg-accent-50 text-accent-600",
  "bg-accent-50 text-accent-600",
  "bg-navy-50 text-navy",
  "bg-navy-50 text-navy",
];
const icons: IconName[] = ["book", "target", "chat", "chart"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About DP Institute"
        intro="An institute focused on understanding, practice and steady progress."
        crumbs={[{ name: "About", path: "/about" }]}
        image={images.classroom}
      />

      <section className="py-16">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal x={-40} y={0} className="relative">
            <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-accent/80" />
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-navy-700 shadow-xl">
              {/* Stand-in photo — change it in src/lib/images.ts */}
              <Image
                src={images.teaching}
                alt="A teacher explaining a problem to students in a classroom"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal x={40} y={0} delay={0.15}>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Who we are</h2>
            <p className="mt-4 text-lg text-foreground">
              {site.name} is an education institute that helps school and competitive-exam
              learners study with structure. Our programs combine clear teaching, regular
              practice and honest feedback.
            </p>
            <p className="mt-4 text-muted">
              Institute history, founding year and leadership details will be added here after
              they are confirmed by {site.name}.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="What we stand for"
            intro="Three principles that shape how we teach and how we talk to families."
            center
          />
          <Stagger as="ul" className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <StaggerItem
                as="li"
                key={v.t}
                className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className={`grid size-12 place-items-center rounded-2xl ${tones[i]}`}>
                  <Icon name={v.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{v.t}</h3>
                <p className="mt-2 text-muted">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Our approach"
            title="How learning works at DP Institute"
            intro="A simple cycle that helps students learn, apply and improve."
          />
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {approach.map((a, i) => (
              <StaggerItem
                key={a.title}
                className="flex gap-5 rounded-3xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tones[i % 4]}`}>
                  <Icon name={icons[i % 4]} className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 text-muted">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-soft p-8 ring-1 ring-line sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Learning environment</h2>
              <p className="mt-2 text-muted">
                Details of classrooms, library and learning resources will be published once the
                institute confirms what is available.
              </p>
            </div>
            <ButtonLink href="/contact" variant="secondary">
              Visit or contact us
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
