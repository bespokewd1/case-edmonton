import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

const HEADER_LINKS = [
  { to: "/about", hash: "", label: "About Us" },
  { to: "/benefits", hash: "", label: "Benefits" },
  { to: "/newsletter", hash: "", label: "Newsletter" },
  { to: "/activities", hash: "", label: "Exercise" },
  { to: "/about", hash: "history", label: "History" },
] as const;
const EXERCISE_LINKS = [
  { to: "/activities", hash: "", label: "All Exercise Programs" },
  { to: "/activities", hash: "exercise", label: "Healthy at Heart" },
  { to: "/activities", hash: "golf", label: "Golf" },
  { to: "/activities", hash: "walking", label: "Walking Group" },
  { to: "/activities", hash: "bowling", label: "Bowling" },
  { to: "/activities", hash: "essentrics", label: "Essentrics / Aging Backwards" },
] as const;
const MORE_LINKS = [
  { to: "/events", hash: "education", label: "Education" },
  { to: "/activities", hash: "social", label: "Social" },
  { to: "/contact", hash: "", label: "Contact Us" },
] as const;
const MORE_RESOURCE_LINKS = [
  { to: "/archives", hash: "", label: "Archives" },
  { to: "/bylaws", hash: "", label: "CASE Bylaws" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [exOpen, setExOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const close = () => { setOpen(false); setExOpen(false); setMoreOpen(false); setMembersOpen(false); };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); setExOpen(false); setMoreOpen(false); setMembersOpen(false); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const linkCls = "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-3 text-[0.78rem] font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-secondary hover:text-primary";
  const mobileLink = "flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-bold uppercase tracking-[0.04em] hover:bg-secondary";
  const subLink = "block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary hover:text-primary";
  const subButton = "flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-foreground hover:bg-secondary hover:text-primary";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 btn btn-primary">Skip to main content</a>
      <div className="container-site grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 sm:min-h-20 xl:flex xl:justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-1 xl:flex">
          {HEADER_LINKS.map((n) => n.to === "/activities" ? (
            <div key={n.label} className="group relative">
              <Button type="button" variant="ghost" className={`${linkCls} h-auto`} aria-expanded={exOpen} aria-controls="desktop-exercise" onClick={() => { setExOpen(v => !v); setMoreOpen(false); }}>
                Exercise <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <ul id="desktop-exercise" className={`${exOpen ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"} absolute left-0 top-full w-72 rounded-xl border border-border bg-card p-2 shadow-soft`}>
                {EXERCISE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}
              </ul>
            </div>
          ) : <Link key={n.label} to={n.to} hash={n.hash} onClick={close} className={linkCls}>{n.label}</Link>)}
          <div className="group relative">
            <Button type="button" variant="ghost" className={`${linkCls} h-auto`} aria-expanded={moreOpen} aria-controls="desktop-more" onClick={() => { setMoreOpen(v => !v); setExOpen(false); setMembersOpen(false); }}>
              More <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </Button>
            <ul id="desktop-more" className={`${moreOpen ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"} absolute right-0 top-full w-60 rounded-xl border border-border bg-card p-2 shadow-soft`}>
              {MORE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}
              <li className="group/members relative">
                <Button type="button" variant="ghost" className={`${subButton} h-auto`} aria-expanded={membersOpen} aria-controls="desktop-members" onClick={() => setMembersOpen(v => !v)}>
                  Members Only <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <ul id="desktop-members" className={`${membersOpen ? "visible opacity-100" : "invisible opacity-0 group-hover/members:visible group-hover/members:opacity-100 group-focus-within/members:visible group-focus-within/members:opacity-100"} absolute right-full top-0 mr-1 w-48 rounded-xl border border-border bg-card p-2 shadow-soft`}>
                  <li><Link to="/members/photos" onClick={close} className={subLink}>Photos</Link></li>
                </ul>
              </li>
              {MORE_RESOURCE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}
            </ul>
          </div>
        </nav>
        <Button type="button" variant="ghost" size="icon" className="h-11 w-11 shrink-0 rounded-lg text-primary xl:hidden [&_svg]:size-6" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(v => !v)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
        <ul className="container-site flex flex-col gap-1 py-4">
          {HEADER_LINKS.map(n => <li key={n.label}>
            {n.to === "/activities" ? <>
              <Button type="button" variant="ghost" aria-expanded={exOpen} aria-controls="mobile-exercise" onClick={() => setExOpen(v => !v)} className={`${mobileLink} h-auto whitespace-normal text-left`}>Exercise <ChevronDown aria-hidden="true" className={`h-5 w-5 ${exOpen ? "rotate-180" : ""}`} /></Button>
              {exOpen && <ul id="mobile-exercise" className="ml-4 border-l-2 border-border pl-2">{EXERCISE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}</ul>}
            </> : <Link to={n.to} hash={n.hash} onClick={close} className={mobileLink}>{n.label}</Link>}
          </li>)}
          <li>
            <Button type="button" variant="ghost" aria-expanded={moreOpen} aria-controls="mobile-more" onClick={() => { setMoreOpen(v => !v); setMembersOpen(false); }} className={`${mobileLink} h-auto whitespace-normal text-left`}>More <ChevronDown aria-hidden="true" className={`h-5 w-5 ${moreOpen ? "rotate-180" : ""}`} /></Button>
            {moreOpen && <ul id="mobile-more" className="ml-4 border-l-2 border-border pl-2">
              {MORE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}
              <li>
                <Button type="button" variant="ghost" aria-expanded={membersOpen} aria-controls="mobile-members" onClick={() => setMembersOpen(v => !v)} className={`${subButton} h-auto`}>Members Only <ChevronDown aria-hidden="true" className={`h-4 w-4 ${membersOpen ? "rotate-180" : ""}`} /></Button>
                {membersOpen && <ul id="mobile-members" className="ml-4 border-l-2 border-border pl-2"><li><Link to="/members/photos" onClick={close} className={subLink}>Photos</Link></li></ul>}
              </li>
              {MORE_RESOURCE_LINKS.map(a => <li key={a.label}><Link to={a.to} hash={a.hash} onClick={close} className={subLink}>{a.label}</Link></li>)}
            </ul>}
          </li>
        </ul>
      </nav>}
    </header>
  );
}
