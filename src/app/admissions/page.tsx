import { images } from "@/lib/images";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { admissionSteps, faqs, site } from "@/lib/site";
import { Container, FaqList, PageHero, SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/icons";

export const metadata = buildMetadata({
  title: "Admissions & Enquiry",
  description:
    "How to apply to DP Institute: a clear four-step admission process and a simple enquiry form. Ask about programs, eligibility and fees.",
  path: "/admissions",
});

const admissionFaqs = faqs.filter((f) => f.category === "Admissions" || f.category === "Fees");

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd data={faqSchema(admissionFaqs)} />
      <PageHero
        title="Admissions"
        intro="A simple process, explained clearly. Start with an enquiry and we will guide you."
        crumbs={[{ name: "Admissions", path: "/admissions" }]}
        image={images.hero}
      />

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Process" title="How to get admission at DP Institute" />
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-navy/20 md:block"
            />
            {admissionSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative grid size-14 place-items-center rounded-full bg-accent font-display text-2xl font-extrabold text-navy ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl bg-soft px-5 py-4 text-sm text-muted">
            Required documents, fees and batch dates are shared by the institute during counselling.
          </p>
        </Container>
      </section>

      <section id="enquiry" className="relative scroll-mt-24 overflow-hidden bg-navy py-20">
        <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-accent/25 blur-3xl"
        />
        <Container className="relative grid gap-12 lg:grid-cols-5">
          <div className="text-white lg:col-span-2">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Send an enquiry</h2>
            <p className="mt-3 text-lg text-slate-200">
              Share a few details and the team will reach out with program information. You can
              also call or message us directly.
            </p>
            <ul className="mt-8 space-y-3">
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/15"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-accent text-navy">
                    <Icon name="phone" className="size-5" />
                  </span>
                  Call {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsappHref}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/15"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-accent text-navy">
                    <Icon name="chat" className="size-5" />
                  </span>
                  Message on WhatsApp
                </a>
              </li>
              <li className="px-1 text-sm text-slate-300">{site.contact.hours}</li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <EnquiryForm />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading title="Admission questions" />
          <div className="mt-8 max-w-3xl">
            <FaqList items={admissionFaqs} withSchema={false} />
          </div>
        </Container>
      </section>
    </>
  );
}
