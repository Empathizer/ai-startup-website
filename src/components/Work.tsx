import WorkTabs, { type WorkCard } from "@/components/WorkTabs";
import { featuredOrder, products, projects, type WorkItem } from "@/lib/site";
import { workDetails } from "@/lib/work";
import { photoFor } from "@/lib/workPhoto";

const withPhoto = (items: WorkItem[]): WorkCard[] =>
  items.map((w) => ({
    ...w,
    photo: photoFor(w.id),
    page: workDetails[w.id] ? `/work/${w.id}` : null,
    // used for the cover when there is no screenshot
    steps: workDetails[w.id]?.flow?.steps.map((s) => s.title) ?? [],
  }));

/** "Projects & products" on the home page: two tabs of cards. */
export default function Work() {
  // the Projects tab lists everything (client work and our own products); Products lists only products
  const rank = (w: WorkItem) => (featuredOrder.indexOf(w.id) + featuredOrder.length + 1) % (featuredOrder.length + 1); // unlisted go last
  const all = [...projects, ...products].sort((a, b) => rank(a) - rank(b));
  return <WorkTabs projects={withPhoto(all)} products={withPhoto(products)} />;
}
