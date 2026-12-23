import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { pageHead } from "@/lib/site";
import { ClientPhoto, ClipArtPanel, ContactCta, Notice, PageHero, PhotoPlaceholder } from "@/components/site/Blocks";
import { clipArt, type ClipArt } from "@/data/clipart";
import { activityPhotos, type ActivityPhoto } from "@/data/photos";

export const Route = createFileRoute("/activities")({
  head: () =>
    pageHead({
      title: "Exercise & Social Programs | Healthy at Heart, Golf, Walking | CASE Edmonton",
      description: "Explore CASE activities in Edmonton: heart-healthy exercise at Terwillegar, golf, walking groups, bowling, Essentrics, and social gatherings.",
      path: "/activities",
    }),
  component: Activities,
});

type Item = { id: string; title: string; body: string[]; location?: string; list?: string[]; note?: string; art?: ClipArt[]; photo?: ActivityPhoto };

const items: Item[] = [
  {
    id: "exercise", photo: activityPhotos.exercise, title: "Healthy at Heart Exercise",
    body: ["Our exercise program offers a variety of engaging activities that support heart health, strength, mobility, and social connection — at a pace that's comfortable and accessible.", "Healthy at Heart meets on Tuesdays and Thursdays, starting with an aerobic class and followed by pickleball."],
    list: ["Aerobic exercise — 11:30 a.m. to 12:15 p.m.", "Pickleball — 12:15 p.m. to 12:45 p.m."],
    location: "Booster Juice Recreation Centre (Terwillegar), Edmonton",
    note: "Tuesdays & Thursdays · 11:30 a.m. – 12:45 p.m. New faces are always welcome.",
  },
  {
    id: "golf", photo: activityPhotos.golf, title: "Golf",
    body: ["Members enjoy regular golf throughout the season at a relaxed, friendly pace that welcomes all skill levels.", "In winter, virtual golf opportunities keep the swing going until spring."],
    location: "Countryside (venue to be confirmed)",
    note: "Contact CASE for current program details.",
  },
  {
    id: "walking", photo: activityPhotos.walking, title: "Walking Group",
    body: ["Seasonal summer walking sessions offer a relaxed, social way to build endurance and enjoy the outdoors."],
    note: "Contact CASE for current program details.",
  },
  {
    id: "bowling", photo: activityPhotos.bowling, title: "Bowling",
    body: ["A fun, low-impact activity that supports coordination, balance, and camaraderie among members."],
    note: "Contact CASE for current program details.",
  },
  {
    id: "essentrics", title: "Essentrics / Aging Backwards", 
    body: ["A full-body workout you can do with ease at any age — building strength and flexibility, and helping you achieve better posture.", "Workouts are available online, so you can follow along at home. Membership-related discounts may be offered."],
    note: "Contact CASE for current program details.",
  },
  {
    id: "social", art: [clipArt.barbecue, clipArt.christmas], title: "Social Programs", 
    body: ["Community and connection are a vital part of CASE. Members often describe the social side of CASE as just as important as the exercise. Our yearly traditions include:"],
    list: ["Summer Barbecue — June", "Christmas Dinner Party — December", "Welcome-Back Dinner — January", "Monthly Social Breakfast"],
    note: "These are recurring traditions. Contact CASE for this year's dates.",
  },
];

function Activities() {
  return (
    <>
      <PageHero eyebrow="Exercise & Social Programs" title="Stay Active. Enjoy Life. Connect With Others." text="Explore the activities that bring CASE members together throughout the year." photo={activityPhotos.exercise} />
      <nav aria-label="Programs on this page" className="container-site pt-10">
        <ul className="flex flex-wrap gap-2">
          {items.map((i) => (
            <li key={i.id}><a href={`#${i.id}`} className="btn btn-outline min-h-11 px-4 text-[0.95rem]">{i.title}</a></li>
          ))}
        </ul>
      </nav>
      <div className="container-site space-y-20 py-16">
        {items.map((i, idx) => (
          <section key={i.id} id={i.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
            {i.photo ? (
              <ClientPhoto photo={i.photo} className={`aspect-[4/3] rounded-3xl ${idx % 2 ? "lg:order-2" : ""}`} />
            ) : i.art ? (
              <ClipArtPanel items={i.art} className={`rounded-3xl ${idx % 2 ? "lg:order-2" : ""}`} />
            ) : (
              <PhotoPlaceholder className={`aspect-[4/3] rounded-3xl ${idx % 2 ? "lg:order-2" : ""}`} />
            )}
            <div>
              <h2 className="text-3xl md:text-4xl">{i.title}</h2>
              <div className="mt-5 space-y-4 text-lg">{i.body.map((p) => <p key={p}>{p}</p>)}</div>
              {i.list && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {i.list.map((l) => (
                    <li key={l} className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-warm" aria-hidden="true" />{l}</li>
                  ))}
                </ul>
              )}
              {i.location && (
                <p className="mt-5 flex items-start gap-2 font-semibold"><MapPin className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />{i.location}</p>
              )}
              {i.note && <Notice>{i.note}</Notice>}
            </div>
          </section>
        ))}
      </div>
      <ContactCta title="Want to try an activity?" text="Get in touch for current schedules and to find out how you can take part." />
    </>
  );
}
