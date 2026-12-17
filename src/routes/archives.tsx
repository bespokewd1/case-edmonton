import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/site/Blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/archives")({
  head: () => {
    const h = pageHead({
      title: "Archives — Coming Soon | CASE Edmonton",
      description: "The CASE archives are coming soon.",
      path: "/archives",
    });
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex" }] };
  },
  component: Archives,
});

function Archives() {
  return <ComingSoonPage eyebrow="CASE Resources" title="Archives" text="The CASE archives are coming soon. Past materials will be added here when they are available." />;
}
