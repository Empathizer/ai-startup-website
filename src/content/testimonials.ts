// ─────────────────────────────────────────────────────────────
// CLIENT TESTIMONIALS: add real reviews here.
//
// The "What clients say" section on the home page stays hidden while this list is empty,
// and appears by itself (with review data for Google) once it has at least one entry.
// Only add genuine reviews you have permission to publish. Never write sample ones.
//
// Each entry:
//   name:     the person's name                         (required)
//   company:  their company, and role if you like       (required)
//   quote:    what they said, word for word             (required)
//   rating:   1–5 stars, only if they gave one          (optional)
//   photo:    a square photo in /public, e.g. "/testimonials/sara.jpg"   (optional)
//   link:     their LinkedIn or company site            (optional)
//
// Example (copy, uncomment and fill in):
//   {
//     name: "Full Name",
//     company: "Role, Company Name",
//     quote: "Their exact words.",
//     rating: 5,
//     photo: "/testimonials/full-name.jpg",
//     link: "https://www.linkedin.com/in/...",
//   },
// ─────────────────────────────────────────────────────────────

export type Testimonial = {
  name: string;
  company: string;
  quote: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  photo?: string;
  link?: string;
};

export const testimonials: Testimonial[] = [
  // add real testimonials here
];
