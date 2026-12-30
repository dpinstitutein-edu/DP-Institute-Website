import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How DP Institute collects, uses and protects the personal information you share through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        intro="What we collect, why we collect it and how you can reach us."
        crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
      />
      <section className="py-14">
        <Container className="max-w-3xl space-y-6 text-foreground">
          <p className="rounded-xl bg-soft p-4 text-sm text-muted">
            Draft template. This policy must be reviewed and approved by {site.name} before the
            website is published.
          </p>
          <h2 className="text-2xl font-bold">Information we collect</h2>
          <p>
            When you send an enquiry we ask for your name, phone number, optional email, the
            program you are interested in and an optional message. We collect only what is needed
            to respond.
          </p>
          <h2 className="text-2xl font-bold">How we use it</h2>
          <p>
            We use your details to answer your enquiry and share admission information. We do not
            sell personal information.
          </p>
          <h2 className="text-2xl font-bold">Retention and your rights</h2>
          <p>
            We keep enquiry details only as long as needed. You may ask us to access, correct or
            delete your information by writing to {site.contact.email}.
          </p>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p>Questions about this policy can be sent to {site.contact.email}.</p>
        </Container>
      </section>
    </>
  );
}
