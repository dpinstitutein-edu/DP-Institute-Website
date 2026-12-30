import { Stagger, StaggerItem } from "@/components/motion";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { faculty } from "@/lib/site";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Our Faculty",
  description:
    "Meet the DP Institute faculty: teachers of mathematics, science and more who focus on clear explanations and student progress.",
  path: "/faculty",
});

export default function FacultyPage() {
  return (
    <>
      <JsonLd
        data={faculty.map((f) => ({
          "@context": "https://schema.org",
          "@type": "Person",
          name: f.name,
          jobTitle: f.role,
          knowsAbout: f.subjects,
        }))}
      />
      <PageHero
        title="Our faculty"
        intro="Teachers who explain clearly, follow each student's progress and make time for doubts."
        crumbs={[{ name: "Faculty", path: "/faculty" }]}
        image={images.teaching}
      />
      <section className="py-16">
        <Container>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((f) => (
              <StaggerItem
                as="article"
                key={f.slug}
                className="overflow-hidden rounded-3xl border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
              >
                <div className="relative h-24 bg-gradient-to-br from-navy to-navy-700">
                  <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
                </div>
                <div className="px-7 pb-7">
                  <div
                    aria-hidden="true"
                    className="relative -mt-10 grid size-20 place-items-center rounded-full bg-accent font-display text-3xl font-bold text-navy ring-4 ring-white"
                  >
                    {f.subjects[0]?.[0]}
                  </div>
                  <h2 className="mt-4 text-xl font-bold">{f.name}</h2>
                  <p className="text-sm font-semibold text-accent-600">{f.role}</p>
                  <p className="mt-3 text-muted">{f.bio}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {f.subjects.map((s) => (
                      <li
                        key={s}
                        className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-navy"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-10 text-sm text-muted">
            Names, qualifications and photographs are published only after the faculty member and
            the institute approve them.
          </p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
