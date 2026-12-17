import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/site/Blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/bylaws")({
  head: () => {
    const h = pageHead({
      title: "CASE Bylaws — Coming Soon | CASE Edmonton",
      description: "CASE bylaws will be available here soon.",
      path: "/bylaws",
    });
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex" }] };
  },
  component: Bylaws,
});

function Bylaws() {
  return <ComingSoonPage eyebrow="CASE Resources" title="CASE Bylaws" text="CASE bylaws will be available here soon." />;
}
