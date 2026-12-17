import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonPage } from "@/components/site/Blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/members/photos")({
  head: () => {
    const h = pageHead({
      title: "Member Photos — Coming Soon | CASE Edmonton",
      description: "The CASE member photo gallery is coming soon.",
      path: "/members/photos",
    });
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex" }] };
  },
  component: MemberPhotos,
});

function MemberPhotos() {
  return <ComingSoonPage eyebrow="Members Only" title="Photos" text="The CASE member photo gallery is coming soon. Photos will be added here when the gallery is ready." showPhotoPlaceholder />;
}
