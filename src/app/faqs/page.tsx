import { images } from "@/lib/images";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { faqs } from "@/lib/site";
import { Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about DP Institute: programs, eligibility, class format, fees, doubt support, admission and contact.",
  path: "/faqs",
});

export default function FaqsPage() {
  const categories = Array.from(new Set(faqs.map((f) => f.category)));
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        title="Frequently asked questions"
        intro="Short, direct answers to what parents and students ask most."
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
        image={images.writing}
      />
      <section className="py-16">
        <Container className="max-w-3xl">
          {categories.map((cat) => (
            <div key={cat} className="mb-12 last:mb-0">
              <h2 className="mb-5 flex items-center gap-3 text-2xl font-extrabold">
                <span aria-hidden="true" className="h-7 w-1.5 rounded-full bg-accent" />
                {cat}
              </h2>
              <FaqList items={faqs.filter((f) => f.category === cat)} withSchema={false} />
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
