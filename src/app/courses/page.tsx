import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { courseImage, images } from "@/lib/images";
import { buildMetadata, courseSchema } from "@/lib/seo";
import { courses } from "@/lib/site";
import { Container, CtaBand, PageHero, PhotoCourseCard } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Courses & Programs",
  description:
    "Compare DP Institute programs: Foundation, Board Exam Preparation, Competitive Exam Preparation and Doubt & Revision Classes. Find eligibility, subjects and format.",
  path: "/courses",
});

export default function CoursesPage() {
  const categories = Array.from(new Set(courses.map((c) => c.category)));
  return (
    <>
      <JsonLd data={courses.map(courseSchema)} />
      <PageHero
        title="Courses & programs"
        intro="Choose the program that fits the student's stage and goals. Each page lists the audience, subjects and format."
        crumbs={[{ name: "Courses", path: "/courses" }]}
        image={images.notebooks}
      />
      <section className="py-16">
        <Container>
          {categories.map((cat) => (
            <div key={cat} className="mb-14 last:mb-0">
              <Reveal className="flex items-center gap-4">
                <h2 className="text-2xl font-extrabold sm:text-3xl">{cat}</h2>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </Reveal>
              <Stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses
                  .filter((c) => c.category === cat)
                  .map((c) => (
                    <StaggerItem key={c.slug}>
                      <PhotoCourseCard course={c} image={courseImage(c.slug)} />
                    </StaggerItem>
                  ))}
              </Stagger>
            </div>
          ))}
          <p className="mt-12 rounded-2xl bg-soft px-5 py-4 text-sm text-muted">
            Fees, batch dates and seat availability are shared by the institute during
            counselling.
          </p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
