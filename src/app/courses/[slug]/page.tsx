import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courseImage } from "@/lib/images";
import { buildMetadata, courseSchema } from "@/lib/seo";
import { courses } from "@/lib/site";
import { ButtonLink, Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return buildMetadata({
    title: `${course.title} — Course Details`,
    description: `${course.summary} Audience, subjects, format and eligibility at DP Institute.`,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  return (
    <>
      <JsonLd data={courseSchema(course)} />
      <PageHero
        title={course.title}
        intro={course.summary}
        crumbs={[
          { name: "Courses", path: "/courses" },
          { name: course.title, path: `/courses/${course.slug}` },
        ]}
        image={courseImage(course.slug)}
      />

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Overview</h2>
              <p className="mt-3 text-lg text-foreground">{course.overview}</p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Subjects covered</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {course.subjects.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-accent-50 px-4 py-2 text-sm font-semibold text-accent-600 ring-1 ring-accent/30"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">What you get</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl bg-soft p-4">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-navy">
                      <Icon name="check" className="size-3.5" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Frequently asked questions</h2>
              <div className="mt-5">
                <FaqList items={course.faqs} />
              </div>
            </div>
          </div>

          <aside className="relative h-fit overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-xl shadow-navy/20 lg:sticky lg:top-24">
            <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-accent/30 blur-3xl"
            />
            <div className="relative">
              <h2 className="text-xl font-extrabold text-white">At a glance</h2>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Who it is for", course.audience],
                  ["Level", course.level],
                  ["Format", course.format],
                  ["Eligibility", course.eligibility],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-2xl bg-white/10 p-3.5">
                    <dt className="font-semibold text-accent">{t}</dt>
                    <dd className="mt-0.5 text-slate-100">{d}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 grid">
                <ButtonLink href={`/admissions?course=${course.slug}#enquiry`}>
                  Enquire about this course
                </ButtonLink>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
