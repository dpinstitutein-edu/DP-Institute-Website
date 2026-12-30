import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms for using the DP Institute website, including information accuracy and acceptable use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms of use"
        intro="The basics of using this website."
        crumbs={[{ name: "Terms", path: "/terms" }]}
      />
      <section className="py-14">
        <Container className="max-w-3xl space-y-6 text-foreground">
          <p className="rounded-xl bg-soft p-4 text-sm text-muted">
            Draft template. These terms must be reviewed and approved by {site.name} before the
            website is published.
          </p>
          <h2 className="text-2xl font-bold">Use of information</h2>
          <p>
            Website content is provided for general information. Program details, fees and
            schedules may change; please confirm with the institute before making decisions.
          </p>
          <h2 className="text-2xl font-bold">Acceptable use</h2>
          <p>
            Please do not misuse the website, submit false enquiries or attempt to disrupt its
            operation.
          </p>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p>Questions about these terms can be sent to {site.contact.email}.</p>
        </Container>
      </section>
    </>
  );
}
