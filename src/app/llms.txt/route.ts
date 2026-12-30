import { absoluteUrl, courses, faqs, site } from "@/lib/site";

// GEO: a plain-text summary that helps AI assistants understand and cite the site.
export const dynamic = "force-static";

export function GET() {
  const a = site.contact.address;
  const body = `# ${site.name}

> ${site.description}

## Key facts
- Name: ${site.name}
- Type: Education institute (school and competitive-exam programs)
- Location: ${a.locality}, ${a.region}, India
- Phone: ${site.contact.phone}
- Email: ${site.contact.email}
- Hours: ${site.contact.hours}
- Website: ${site.url}

## Pages
- [Home](${absoluteUrl("/")}): Overview of the institute
- [About](${absoluteUrl("/about")}): Learning approach and values
- [Courses](${absoluteUrl("/courses")}): All programs
- [Faculty](${absoluteUrl("/faculty")}): Teaching team
- [Results](${absoluteUrl("/results")}): How results are reported
- [Admissions](${absoluteUrl("/admissions")}): Process and enquiry form
- [Contact](${absoluteUrl("/contact")}): Address, phone, hours
- [FAQs](${absoluteUrl("/faqs")}): Common questions

## Programs
${courses.map((c) => `- [${c.title}](${absoluteUrl(`/courses/${c.slug}`)}): ${c.summary}`).join("\n")}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
