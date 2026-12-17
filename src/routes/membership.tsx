import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, GraduationCap, Info, Users } from "lucide-react";
import { pageHead } from "@/lib/site";
import { PageHero, SectionHeading } from "@/components/site/Blocks";

export const Route = createFileRoute("/membership")({
  head: () =>
    pageHead({
      title: "Membership | Join CASE Edmonton",
      description: "Learn about joining the Cardiac Athletic Society of Edmonton. Membership is open to anyone interested in heart-healthy, active living.",
      path: "/membership",
    }),
  component: Membership,
});

const benefits = [
  { icon: Dumbbell, t: "Exercise & Recreation", d: "Learn about opportunities to participate in physical and recreational activities." },
  { icon: Users, t: "Community Connections", d: "Build friendships through social gatherings and shared experiences." },
  { icon: GraduationCap, t: "Educational Opportunities", d: "Attend informative sessions about health, wellness, and practical everyday topics." },
  { icon: Info, t: "Member Information", d: "Receive information about CASE news, activities, and membership opportunities." },
];

const steps = [
  { t: "Learn About CASE", d: "Explore our activities, events, and community benefits." },
  { t: "Contact Us", d: "Reach out to CASE for membership information." },
  { t: "Get Involved", d: "Learn how to participate in upcoming activities and community events." },
];

function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Join a Community That Cares About Staying Active" text="CASE brings together people interested in heart-healthy living, recreation, education, and meaningful social connections." photoPlaceholder />

      <section className="bg-secondary py-20">
        <div className="container-site">
          <SectionHeading center eyebrow="Benefits" title="What membership offers" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.t} className="card-surface p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft text-sage-deep"><b.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mt-5 text-xl">{b.t}</h3>
                <p className="mt-2 text-muted-foreground">{b.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeading center eyebrow="How to join" title="Three simple steps" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="card-surface p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-5 text-xl">Step {i + 1} — {s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>

      </section>
    </>
  );
}
