"use client";

import Link from "next/link";

import Button from "@/components/ui/Button";
import StatusCard from "@/components/ui/StatusCard";
import ServeStudyDescription from "@/components/serve/ServeStudyDescription";
import { useServeTimetable } from "@/hooks/useServeTimetable";

export default function ServeLearningPath() {
  const { studies, loading, error, reload } = useServeTimetable();
  const featuredStudies = studies.slice(0, 6);

  return (
    <section id="journey" className="bg-[#0788dc] px-5 py-24 text-[#06182b]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 rounded-[2rem] border border-white/15 bg-[#06182b]/15 p-5 sm:p-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/serve/mansiting with bible.jpg"
              alt="A person holding the Bible for practical Christian conversation"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[.2em] text-white">
              The programme lineup
            </p>
            <h2 className="text-4xl font-black leading-tight text-white sm:text-6xl">
              Conversations.<br />Presentations.<br />Practical conversions.
            </h2>
            <p className="mt-5 max-w-2xl text-lg font-bold leading-8 text-white">
              Follow our programme lineup for upcoming interviews and Christian stories. Presentation and conversation updates appear here as they are announced.
            </p>
          </div>
        </div>

        {error ? (
          <StatusCard
            kind="error"
            title="The programme lineup could not be refreshed"
            description={error}
            actions={<Button size="sm" onClick={reload}>Retry</Button>}
            className="mt-6"
          />
        ) : null}

        {loading ? (
          <StatusCard kind="loading" title="Loading the programme lineup" className="mt-6" />
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredStudies.map((study) => (
            <article
              key={study.id}
              className="min-w-0 rounded-3xl border border-[#06182b]/15 bg-white/90 p-7"
            >
              <span className="text-sm font-black tracking-[.18em]">
                  Programme {study.study_number.toString().padStart(2, "0")}
              </span>
              <h3 className="mt-4 break-words text-xl font-black">{study.title}</h3>
              {study.description ? (
                <ServeStudyDescription
                  id={study.id}
                  title={study.title}
                  description={study.description}
                  className="mt-3 text-[#06182b]/75"
                />
              ) : null}
            </article>
          ))}
        </div>

        {!loading && !error && studies.length === 0 ? (
          <StatusCard kind="info" title="No programme entries yet" description="Upcoming presentations and interviews will appear here." className="mt-6" />
        ) : null}

        <div className="mt-8 rounded-3xl bg-[#06182b] p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#a5ff00]">
              The complete programme
            </p>
            <h3 className="mt-2 text-2xl font-black">
              {studies.length
                ? `${studies.length} published programme entries.`
                : "Upcoming presentations and interview conversations."}
            </h3>
          </div>
          <Link
            href="/serve/timetable"
            className="mt-6 inline-block rounded-full bg-[#a5ff00] px-7 py-3 font-bold text-[#06182b] md:mt-0"
          >
            View full programme lineup <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
