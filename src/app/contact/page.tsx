import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";

export const metadata = buildMetadata({
  title: "Contact DP Institute",
  description:
    "Contact DP Institute: address, phone, WhatsApp, email, opening hours and map. Call, message or visit during working hours.",
  path: "/contact",
});

export default function ContactPage() {
  const a = site.contact.address;
  const rows: { t: string; v: string; href?: string; icon: IconName; tone: string }[] = [
    {
      t: "Address",
      v: `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`,
      icon: "target",
      tone: "bg-accent-50 text-accent-600",
    },
    {
      t: "Phone",
      v: site.contact.phone,
      href: site.contact.phoneHref,
      icon: "phone",
      tone: "bg-navy-50 text-navy",
    },
    {
      t: "WhatsApp",
      v: "Message us on WhatsApp",
      href: site.contact.whatsappHref,
      icon: "chat",
      tone: "bg-accent-50 text-accent-600",
    },
    {
      t: "Email",
      v: site.contact.email,
      href: `mailto:${site.contact.email}`,
      icon: "book",
      tone: "bg-navy-50 text-navy",
    },
    { t: "Opening hours", v: site.contact.hours, icon: "chart", tone: "bg-accent-50 text-accent-600" },
  ];
  return (
    <>
      <PageHero
        title="Contact us"
        intro="Call, message or visit. We are happy to answer questions about programs and admission."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        image={images.groupStudy}
      />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Stagger as="dl" className="grid gap-4 sm:grid-cols-2">
              {rows.map((r, i) => (
                <StaggerItem
                  key={r.t}
                  className={`flex items-start gap-4 rounded-3xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${r.tone}`}>
                    <Icon name={r.icon} className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-sm font-semibold text-muted">{r.t}</dt>
                    <dd className="mt-0.5 break-words text-lg font-bold text-navy">
                      {r.href ? (
                        <a href={r.href} className="hover:underline">
                          {r.v}
                        </a>
                      ) : (
                        r.v
                      )}
                    </dd>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <p className="mt-5 text-sm text-muted">
              Contact details shown are placeholders until the institute confirms them.
            </p>
          </div>

          <Reveal x={40} y={0} className="relative h-fit overflow-hidden rounded-[2rem] bg-navy p-8 text-white">
            <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-60 rounded-full bg-accent/30 blur-3xl"
            />
            <div className="relative">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent text-navy">
                <Icon name="target" className="size-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-white">Find us</h2>
              <p className="mt-3 text-slate-200">
                Open the map for directions to the institute. An embedded map will be added once the
                verified address is supplied.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={site.contact.mapHref}>Get directions</ButtonLink>
                <ButtonLink href="/admissions#enquiry" variant="ghost">
                  Send an enquiry
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
