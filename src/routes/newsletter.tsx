import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { pageHead } from "@/lib/site";

const ISSUE = {
  label: "December 2026",
  pdf: "/newsletters/heart-murmurs-december-2026.pdf",
  fileName: "Heart-Murmurs-December-2026.pdf",
  width: 1400,
  heights: [1811, 1811, 1811, 1811, 1811, 1811, 1082, 1082],
};

const pageModules = import.meta.glob<string>("@/assets/newsletters/2026-12/*.webp", { eager: true, import: "default" });
const pages = Object.keys(pageModules).sort().map((key) => pageModules[key]).filter((src): src is string => typeof src === "string");

export const Route = createFileRoute("/newsletter")({
  head: () =>
    pageHead({
      title: "Heart Murmurs Newsletter | CASE Edmonton",
      description: "Read or download Heart Murmurs, the membership newsletter of the Cardiac Athletic Society of Edmonton, with heart-health articles and program updates.",
      path: "/newsletter",
    }),
  component: Newsletter,
});

function IssueActions() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={ISSUE.pdf} download={ISSUE.fileName} className="btn btn-primary">
        <Download className="h-5 w-5" aria-hidden="true" />Download PDF
      </a>
      <a href={ISSUE.pdf} target="_blank" rel="noopener" className="btn btn-outline">
        <ExternalLink className="h-5 w-5" aria-hidden="true" />Open Full Screen
      </a>
    </div>
  );
}

function Newsletter() {
  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="container-site max-w-4xl py-12 md:py-16">
          <h1 className="text-3xl md:text-5xl">Heart Murmurs — CASE Newsletter</h1>
          <p className="mt-5 text-lg text-muted-foreground md:text-xl">Heart Murmurs is our membership newsletter, with articles on heart-health management along with updates on upcoming events and programs.</p>
        </div>
      </section>

      <section aria-labelledby="issue-title" className="container-site max-w-4xl py-10 md:py-14">
        <div className="card-surface flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <p className="eyebrow">Latest issue</p>
            <h2 id="issue-title" className="mt-1 text-2xl md:text-3xl">{ISSUE.label}</h2>
            <p className="mt-1 text-muted-foreground">{pages.length} pages · PDF</p>
          </div>
          <IssueActions />
        </div>

        <ol className="mt-8 space-y-5" aria-label={`Heart Murmurs ${ISSUE.label} pages`}>
          {pages.map((src, i) => (
            <li key={src}>
              <a href={`${ISSUE.pdf}#page=${i + 1}`} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-border bg-white shadow-soft">
                <img
                  src={src}
                  alt={`Heart Murmurs ${ISSUE.label}, page ${i + 1} of ${pages.length}`}
                  width={ISSUE.width}
                  height={ISSUE.heights[i] ?? 1811}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                  className="h-auto w-full"
                />
              </a>
              <p className="mt-2 text-center text-sm font-semibold text-muted-foreground">Page {i + 1} of {pages.length}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-lg">Tap any page to enlarge it, or save the whole issue to read later.</p>
          <IssueActions />
        </div>
      </section>
    </>
  );
}
