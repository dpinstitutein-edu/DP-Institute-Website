import { ButtonLink, Container } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">We couldn&apos;t find that page</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/courses" variant="secondary">
          View courses
        </ButtonLink>
      </div>
    </Container>
  );
}
