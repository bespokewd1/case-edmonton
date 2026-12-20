import { Link } from "@tanstack/react-router";
import { CalendarClock, Camera, MapPin, Clock, Tag } from "lucide-react";
import type { ReactNode } from "react";
import type { CaseEvent } from "@/data/events";
import type { ClipArt } from "@/data/clipart";
import type { ActivityPhoto } from "@/data/photos";

export function ClientPhoto({ photo, className = "", priority = false }: { photo: ActivityPhoto; className?: string; priority?: boolean }) {
  return <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className={`w-full bg-secondary object-contain ${className}`} />;
}

/** Reserved space for future client-supplied photography. */
export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Photo coming soon"
      data-testid="photo-placeholder"
      className={`flex w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed border-primary/20 bg-secondary px-4 py-6 text-center ${className}`}
    >
      <Camera className="h-7 w-7 text-primary/45" aria-hidden="true" />
      <p className="text-sm font-bold text-primary/80">Photo Coming Soon</p>
    </div>
  );
}

/** Labelled activity clip art shown in place of a photo space. */
export function ClipArtPanel({ items, className = "", showLabels = true }: { items: ClipArt[]; className?: string; showLabels?: boolean }) {
  const cols = items.length >= 3 ? "grid-cols-3" : items.length === 2 ? "grid-cols-2" : "grid-cols-1";
  return (
    <div data-testid="clip-art-panel" className={`grid items-end gap-3 border border-border bg-card p-4 sm:gap-5 sm:p-6 ${cols} ${className}`}>
      {items.map((a) => (
        <figure key={a.label} className="flex min-w-0 flex-col items-center gap-3">
          <img src={a.src} alt={a.alt} width={a.width} height={a.height} loading="lazy" className={`w-auto max-w-full object-contain ${items.length === 1 ? "h-44 sm:h-60" : "h-28 sm:h-44"}`} />
          {showLabels && <figcaption className="text-center text-sm font-bold text-primary sm:text-base">{a.label}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, photoPlaceholder = false, photo }: { eyebrow: string; title: string; text: string; photoPlaceholder?: boolean; photo?: ActivityPhoto }) {
  return (
    <section className="border-b border-border bg-card">
      <div className={`container-site grid items-center gap-10 py-14 md:py-20 ${photoPlaceholder || photo ? "lg:grid-cols-2" : ""}`}>
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
          <p className="mt-5 text-lg text-muted-foreground md:text-xl">{text}</p>
        </div>
        {photo ? <ClientPhoto photo={photo} priority className="aspect-[4/3] rounded-2xl" /> : photoPlaceholder && <PhotoPlaceholder className="aspect-[4/3] rounded-2xl" />}
      </div>
    </section>
  );
}

export function ComingSoonPage({ eyebrow, title, text, showPhotoPlaceholder = false }: { eyebrow: string; title: string; text: string; showPhotoPlaceholder?: boolean }) {
  return (
    <section className="container-site py-16 md:py-24">
      <div className="card-surface mx-auto max-w-3xl p-8 md:p-12">
        <p className="eyebrow">{eyebrow}</p>
        <p className="mt-6 inline-block rounded-full bg-sage-soft px-4 py-1 text-sm font-bold text-sage-deep">Coming Soon</p>
        <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg text-muted-foreground md:text-xl">{text}</p>
        <div role="note" className="mt-7 rounded-xl border-l-4 border-warm bg-secondary px-5 py-4">
          <p className="font-bold text-primary">Member login is not set up yet.</p>
          <p className="mt-1 text-muted-foreground">Please do not try to sign in or create an account. We’ll announce it when member access is ready.</p>
        </div>
        {showPhotoPlaceholder && <PhotoPlaceholder className="mt-8 aspect-[16/7] rounded-2xl" />}
        <Link to="/contact" className="btn btn-outline mt-8">Contact CASE</Link>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, center }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl md:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 rounded-xl border-l-4 border-sage bg-sage-soft px-5 py-4 font-semibold text-foreground">{children}</p>
  );
}

export function EventCard({ event }: { event: CaseEvent }) {
  const date = new Date(`${event.date}T12:00:00`).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  return (
    <article className="card-surface flex flex-col p-6">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-sage-deep"><Tag className="h-4 w-4" aria-hidden="true" />{event.category}</p>
      <h3 className="mt-2 text-xl">{event.title}</h3>
      <ul className="mt-4 space-y-2 text-[0.95rem]">
        <li className="flex gap-2"><CalendarClock className="mt-1 h-4 w-4 text-primary" aria-hidden="true" />{date}</li>
        <li className="flex gap-2"><Clock className="mt-1 h-4 w-4 text-primary" aria-hidden="true" />{event.time}</li>
        <li className="flex gap-2"><MapPin className="mt-1 h-4 w-4 text-primary" aria-hidden="true" />{event.location}</li>
      </ul>
      <p className="mt-4 flex-1 text-muted-foreground">{event.description}</p>
      <Link to="/contact" className="btn btn-outline mt-6 self-start">View Details</Link>
    </article>
  );
}

export function EmptyEvents({ title, text }: { title: string; text: string }) {
  return (
    <div className="card-surface flex flex-col items-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
        <CalendarClock className="h-7 w-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl">{title}</h3>
      <p className="mt-3 max-w-lg text-muted-foreground">{text}</p>
    </div>
  );
}

export function ContactCta({ title = "Have a question? We'd love to hear from you.", text = "Reach out to CASE for current schedules, membership details, or anything else you'd like to know." }: { title?: string; text?: string }) {
  return (
    <section className="container-site mt-24">
      <div className="rounded-3xl bg-primary px-6 py-14 text-center md:px-16">
        <h2 className="text-3xl text-primary-foreground md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">{text}</p>
        <Link to="/contact" className="btn btn-light mt-8">Contact CASE</Link>
      </div>
    </section>
  );
}
