/**
 * ALL site photos live here. They are free Unsplash stand-ins so the design looks complete now.
 *
 * To use your own photos later: put files in /public/images and change a value below to a local path,
 * e.g.  hero: "/images/hero.jpg".  Nothing else needs to change.
 * (Do not present stand-in photos as real DP Institute students, faculty or facilities.)
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u("1571260899304-425eee4c7efc", 1400),
  classroom: u("1509062522246-3755977927d7"),
  teaching: u("1577896851231-70ef18881754"),
  groupStudy: u("1522202176988-66273c2fd55f"),
  notebooks: u("1456513080510-7bf3a84b82f8"),
  writing: u("1434030216411-0b793f4b4173", 1200),
  focus: u("1513258496099-48168024aec0", 1200),
  young: u("1588072432836-e10032774350", 1200),
};

const byCourse: Record<string, string> = {
  "foundation-program": images.young,
  "board-exam-preparation": images.writing,
  "competitive-exam-preparation": images.focus,
  "doubt-and-revision-classes": images.teaching,
};

export const courseImage = (slug: string) => byCourse[slug] ?? images.classroom;
