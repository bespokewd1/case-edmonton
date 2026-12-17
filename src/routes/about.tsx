import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, GraduationCap, Trophy, Users } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ContactCta, PageHero, SectionHeading, PhotoPlaceholder } from "@/components/site/Blocks";
import { historyContent } from "@/data/history";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About CASE | Cardiac Athletic Society of Edmonton",
      description: "Learn about the Cardiac Athletic Society of Edmonton: our mission, our story since 1979, and the welcoming community we've built around active living.",
      path: "/about",
    }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About CASE" title="About the Cardiac Athletic Society of Edmonton" text="Building strength, friendships, and community through active living since 1979." photoPlaceholder />

      <section className="container-site grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Who we are" title="A community built around active living" />
          <div className="mt-6 space-y-4 text-lg">
            <p>CASE is a community of adults committed to maintaining a healthy heart through exercise, education, and social programs.</p>
            <p>Today, we welcome new members who have completed cardiac rehabilitation, as well as anyone who simply wants to support a healthy heart lifestyle by taking part in our programs.</p>
          </div>
        </div>
        <div className="card-surface self-start border-l-4 border-l-warm p-8">
          <p className="eyebrow">Our mission</p>
          <p className="mt-4 text-2xl font-bold leading-snug text-primary">
            To encourage active living, continued learning, and meaningful social connections through accessible community programs and shared experiences.
          </p>
        </div>
      </section>

      <section id="history" className="scroll-mt-28 bg-secondary py-16 md:py-20" aria-labelledby="history-title">
        <div className="container-site">
          <div id="history-title">
            <SectionHeading eyebrow="Our story" title="The History of CASE" />
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="CASE history milestones">
            {historyContent.milestones.map((milestone) => (
              <li key={milestone.year} className="card-surface border-t-4 border-t-warm p-5">
                <p className="text-2xl font-extrabold text-primary">{milestone.year}</p>
                <p className="mt-1 font-semibold text-muted-foreground">{milestone.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
            <article className="card-surface p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">1979 · University of Alberta</p>
              <h3 className="mt-4 text-2xl sm:text-3xl">Rehabilitation Unit – Unit 56</h3>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                {historyContent.rehabilitationParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>

            <article className="card-surface p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">1980 · University of Alberta</p>
              <h3 className="mt-4 text-2xl sm:text-3xl">Cardiac Self-Help Group</h3>
              <div className="mt-6 space-y-5 text-lg leading-relaxed">
                {historyContent.selfHelpParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p>Its main objective as stated by Walter Schoepp was:</p>
                <blockquote className="rounded-r-xl border-l-4 border-warm bg-secondary px-5 py-4 font-semibold text-primary">
                  “{historyContent.selfHelpQuote}”.
                </blockquote>
              </div>
            </article>
          </div>

          <article className="card-surface mt-6 p-6 sm:p-8 lg:p-10">
            <p className="eyebrow">1988–1990 · An independent society</p>
            <h3 className="mt-4 max-w-4xl text-2xl sm:text-3xl">Cardiac Athletic Society of Edmonton (CASE)</h3>
            <p className="mt-6 max-w-5xl text-lg leading-relaxed">{historyContent.caseFormationParagraph}</p>

            <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
              <section className="rounded-2xl bg-secondary p-6 sm:p-7" aria-labelledby="original-activities-title">
                <h4 id="original-activities-title" className="text-2xl font-bold text-primary">Activities adopted from the Self-Help Group</h4>
                <p className="mt-4 leading-relaxed">{historyContent.adoptedIntroduction}</p>
                <ul className="mt-5 space-y-3">
                  {historyContent.originalActivities.map((activity) => (
                    <li key={activity} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-warm" aria-hidden="true" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl bg-secondary p-6 sm:p-7" aria-labelledby="later-activities-title">
                <h4 id="later-activities-title" className="text-2xl font-bold text-primary">How CASE evolved</h4>
                <p className="mt-4 leading-relaxed">{historyContent.evolutionParagraph}</p>
                <p className="mt-5 font-bold">Other activities were added:</p>
                <ul className="mt-4 space-y-3">
                  {historyContent.laterActivities.map((activity) => (
                    <li key={activity} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-warm" aria-hidden="true" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-10 grid gap-5 border-t border-border pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
              <h4 className="text-2xl font-bold text-primary">Exercise locations and instruction</h4>
              <p className="max-w-5xl text-lg leading-relaxed">{historyContent.exerciseHistoryParagraph}</p>
            </div>
          </article>

          <footer className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <p className="eyebrow">History attribution</p>
            <p className="mt-4 max-w-5xl leading-relaxed text-muted-foreground">{historyContent.attribution}</p>
          </footer>
        </div>
      </section>

      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-2">
        <PhotoPlaceholder className="aspect-[4/3] w-full rounded-3xl" />
        <div>
          <SectionHeading eyebrow="Our community today" title="Active, curious, and connected" text="Today, CASE members stay involved through a mix of activities that keep the body moving and the friendships growing." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { icon: Dumbbell, t: "Exercise" },
              { icon: GraduationCap, t: "Education" },
              { icon: Trophy, t: "Recreation" },
              { icon: Users, t: "Social engagement" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="card-surface flex items-center gap-3 p-4 font-bold">
                <Icon className="h-5 w-5 text-sage-deep" aria-hidden="true" />{t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />

      <section className="container-site mt-16" aria-labelledby="join-us-title">
        <div className="card-surface p-6 sm:p-10">
          <h2 id="join-us-title" className="text-3xl md:text-4xl">Join Us</h2>
          <p className="mt-5 max-w-3xl text-lg">
            Membership is available to anyone interested in a heart-health program and its associated activities, but people who join are most often those who have had a cardiac incident or surgery. CASE encourages participation by spouses and significant others in our social and educational events.
          </p>
          <a className="btn btn-primary mt-7" href="https://form.jotform.com/250256478656063">
            Join CASE
          </a>
        </div>
      </section>
    </>
  );
}
