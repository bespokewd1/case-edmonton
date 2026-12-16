import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, HeartPulse } from "lucide-react";
import { pageHead } from "@/lib/site";
import { rehabParagraphs, exerciseIntro, heartBenefits, essentricsIntro, essentricsClasses, socialIntro, socialSections } from "@/data/benefits";

export const Route = createFileRoute("/benefits")({
  head: () => pageHead({
    title: "Benefits of CASE | Heart Health & Life After Rehab",
    description: "Explore life after cardiac rehabilitation, the heart benefits of exercise, Essentrics, and the value of social connections with CASE Edmonton.",
    path: "/benefits",
  }),
  component: Benefits,
});

const sections = [
  { id: "after-rehab", title: "Life after rehab" },
  { id: "heart-benefits", title: "7 heart benefits of exercise" },
  { id: "essentrics-benefits", title: "Benefits of Essentrics" },
  { id: "being-social", title: "Benefits of being social" },
] as const;

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return <div className="mt-6 space-y-5 text-lg leading-relaxed">{paragraphs.map(text => <p key={text}>{text}</p>)}</div>;
}

function Benefits() {
  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="container-site py-10 sm:py-16">
          <p className="eyebrow">Active living. Lasting connections.</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">Benefits of CASE</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">Keep moving, keep learning, and stay connected after cardiac rehabilitation.</p>
          <nav aria-label="On this page" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map(s => <Link key={s.id} to="/benefits" hash={s.id} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3 font-bold text-primary hover:bg-secondary">{s.title}<ArrowDown className="h-4 w-4 shrink-0 text-warm" aria-hidden="true" /></Link>)}
          </nav>
        </div>
      </section>

      <div className="container-site max-w-5xl">
        <section id="after-rehab" aria-labelledby="rehab-title" className="scroll-mt-28 py-12 sm:py-16">
          <p className="eyebrow">Your next chapter</p>
          <h2 id="rehab-title" className="mt-3 text-3xl sm:text-4xl">Wrapping Up Your Rehab — What Now?</h2>
          <Paragraphs paragraphs={rehabParagraphs} />
          <Link to="/about" hash="join-us-title" className="btn btn-primary mt-7">Learn how to join CASE<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </section>
      </div>

      <section id="heart-benefits" aria-labelledby="exercise-title" className="scroll-mt-28 bg-secondary py-12 sm:py-16">
        <div className="container-site max-w-5xl">
          <p className="eyebrow">Movement matters</p>
          <h2 id="exercise-title" className="mt-3 text-3xl sm:text-4xl">7 Heart Benefits of Exercise</h2>
          <Paragraphs paragraphs={exerciseIntro} />
          <ol className="mt-8 grid gap-5">
            {heartBenefits.map((b, i) => <li key={b.title} className="card-surface p-5 sm:p-8">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-extrabold text-primary-foreground">{i + 1}</span>
                <h3 className="pt-1 text-xl sm:text-2xl">{b.title}</h3>
              </div>
              <p className="mt-4 text-lg leading-relaxed">{b.text}</p>
            </li>)}
          </ol>
          <p className="mt-6 text-base text-muted-foreground">Source: <a href="https://www.hopkinsmedicine.org/health/wellness-and-prevention/7-heart-benefits-of-exercise" className="font-semibold text-primary underline underline-offset-4">Johns Hopkins Medicine — 7 Heart Benefits of Exercise</a></p>
        </div>
      </section>

      <section id="essentrics-benefits" aria-labelledby="essentrics-title" className="container-site max-w-5xl scroll-mt-28 py-12 sm:py-16">
        <p className="eyebrow">Stretch. Strengthen. Rebalance.</p>
        <h2 id="essentrics-title" className="mt-3 text-3xl sm:text-4xl">Benefits of Essentrics</h2>
        <Paragraphs paragraphs={essentricsIntro} />
        <div className="mt-8 grid gap-5">
          {essentricsClasses.map(c => <article key={c.title} className="card-surface border-l-4 border-l-warm p-5 sm:p-8">
            <h3 className="text-xl sm:text-2xl">{c.title}</h3>
            <p className="mt-4 text-lg leading-relaxed">{c.text}</p>
          </article>)}
        </div>
        <Link to="/activities" hash="essentrics" className="btn btn-outline mt-7">Explore Essentrics</Link>
      </section>

      <section id="being-social" aria-labelledby="social-title" className="scroll-mt-28 border-y border-border bg-card py-12 sm:py-16">
        <div className="container-site max-w-5xl">
          <p className="eyebrow">A place to belong</p>
          <h2 id="social-title" className="mt-3 text-3xl sm:text-4xl">Heart Health Benefits of Being Social</h2>
          <Paragraphs paragraphs={socialIntro} />
          {socialSections.map(s => <div key={s.title} className="mt-10 border-t border-border pt-8">
            <h3 className="text-2xl sm:text-3xl">{s.title}</h3>
            <Paragraphs paragraphs={s.paragraphs} />
          </div>)}
          <p className="mt-6 text-base text-muted-foreground">Source: MDVIP (August 3, 2023), “The Heart Health Benefits of Being Social.” <a href="https://www.mdvip.com" className="font-semibold text-primary underline underline-offset-4">Visit MDVIP</a></p>
        </div>
      </section>

      <section className="container-site max-w-5xl mt-10">
        <div className="flex items-start gap-4 rounded-xl border border-border bg-secondary p-5 sm:p-7">
          <HeartPulse className="mt-1 h-6 w-6 shrink-0 text-warm" aria-hidden="true" />
          <p className="text-base leading-relaxed">This information is for general education, not personal medical advice. Benefits and suitable activities vary from person to person. CASE is a community group, not a medical service. Follow your healthcare provider’s advice, especially after a cardiac incident or surgery, and ask before changing your exercise program.</p>
        </div>
        <div className="mt-10 rounded-2xl bg-primary p-6 sm:p-10">
          <h2 className="text-3xl text-primary-foreground">We would love to have you join us.</h2>
          <p className="mt-4 text-lg text-primary-foreground/90">Keep your commitment to active living going with a welcoming community.</p>
          <Link to="/about" hash="join-us-title" className="btn btn-light mt-6">Learn how to join CASE</Link>
        </div>
      </section>
    </>
  );
}