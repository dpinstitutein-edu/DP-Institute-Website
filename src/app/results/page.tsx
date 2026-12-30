import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";

export const metadata = buildMetadata({
  title: "Results & Achievements",
  description:
    "How DP Institute reports student results and achievements: verified, dated and published with the student's consent.",
  path: "/results",
});

const principles: { t: string; d: string; icon: IconName; tone: string }[] = [
  {
    t: "Verified",
    d: "Every result is checked against official marksheets or exam records before publishing.",
    icon: "check",
    tone: "bg-navy-50 text-navy",
  },
  {
    t: "Dated",
    d: "Each result shows the exam, the year and the context, so it can be understood fairly.",
    icon: "chart",
    tone: "bg-accent-50 text-accent-600",
  },
  {
    t: "Consented",
    d: "Names and photographs appear only with the written consent of the student or guardian.",
    icon: "chat",
    tone: "bg-navy-50 text-navy",
  },
];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        title="Results & achievements"
        intro="We publish outcomes only when they are verified, dated and shared with permission."
        crumbs={[{ name: "Results", path: "/results" }]}
        image={images.focus}
      />
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Our standard"
            title="How we report results"
            intro="Honest reporting helps parents compare institutes fairly."
          />
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <StaggerItem
                key={p.t}
                className="rounded-3xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
              >
                <span className={`grid size-12 place-items-center rounded-2xl ${p.tone}`}>
                  <Icon name={p.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{p.t}</h3>
                <p className="mt-2 text-muted">{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="relative mt-14 overflow-hidden rounded-[2rem] bg-soft p-10 text-center ring-1 ring-line">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 -top-10 size-40 rounded-full bg-accent/20 blur-2xl"
            />
            <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-navy text-accent">
              <Icon name="cap" className="size-7" />
            </span>
            <h2 className="relative mt-5 text-2xl font-extrabold">Result highlights coming soon</h2>
            <p className="relative mx-auto mt-2 max-w-xl text-muted">
              Verified student results and achievements will appear here once the institute
              submits them with supporting evidence and consent.
            </p>
          </Reveal>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
