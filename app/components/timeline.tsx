"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "./section-heading";
import { dictionaries } from "../lib/getDictionary";

type TimelineProps = {
    education: typeof dictionaries.en.education;
    experience: typeof dictionaries.en.experience;
};

type EducationEntry = typeof dictionaries.en.education.education[number];
type ExperienceEntry = typeof dictionaries.en.experience.list[number];

const CERT_TYPES = ["Certification", "Sertifikasi", "資格", "证书"];

/** Approximate start (YYYYMM) per entry id for chronological sorting. */
const START_ORDER: Record<string, number> = {
    "sutomo-1": 201907,
    sim: 202210,
    uow: 202310,
    PPISVolunteer: 202505,
    NTUxBase: 202508,
};

type TimelineEntry =
    | { kind: "education"; sortKey: number; entry: EducationEntry }
    | { kind: "experience"; sortKey: number; entry: ExperienceEntry };

function EducationDetails({
    entry,
    dict,
}: {
    entry: EducationEntry;
    dict: typeof dictionaries.en.education;
}) {
    const [open, setOpen] = useState(false);
    if (!entry.major && !entry.award) return null;

    return (
        <div className="mt-4">
            <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-accent-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
            >
                {open ? dict.hideDetails : dict.viewDetails}
                <ChevronDown
                    size={15}
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>
            {open && (
                <dl className="mt-2 space-y-3 border-l-2 border-accent pl-4">
                    {entry.major && (
                        <div>
                            <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                                {dict.major}
                            </dt>
                            <dd className="mt-1 text-[15px]">{entry.major}</dd>
                        </div>
                    )}
                    {entry.award && (
                        <div>
                            <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                                {dict.award}
                            </dt>
                            <dd className="mt-1 text-[15px]">
                                {entry.award}
                            </dd>
                        </div>
                    )}
                </dl>
            )}
        </div>
    );
}

export default function Timeline({ education, experience }: TimelineProps) {
    const entries: TimelineEntry[] = [
        ...education.education.map(
            (entry): TimelineEntry => ({
                kind: "education",
                sortKey: START_ORDER[entry.id] ?? 0,
                entry,
            })
        ),
        ...experience.list
            .filter((item) => !CERT_TYPES.includes(item.type))
            .map(
                (entry): TimelineEntry => ({
                    kind: "experience",
                    sortKey: START_ORDER[entry.id] ?? 0,
                    entry,
                })
            ),
    ].sort((a, b) => b.sortKey - a.sortKey);

    const credentials = experience.list.filter((item) =>
        CERT_TYPES.includes(item.type)
    );

    return (
        <section id="journey" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                <SectionHeading
                    index="03"
                    title={experience.journeyTitle}
                    meta={String(entries.length + credentials.length).padStart(2, "0")}
                />

                {/* Chronology */}
                <ol id="education" className="mt-10 scroll-mt-24">
                    {entries.map((item) => (
                        <li
                            key={`${item.kind}-${item.entry.id}`}
                            className="grid grid-cols-1 gap-2 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-6"
                        >
                            <div className="md:col-span-3">
                                <p className="font-mono text-xs leading-5 text-muted">
                                    {item.entry.period}
                                </p>
                                <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                    {item.kind === "education"
                                        ? education.title
                                        : item.entry.type}
                                </p>
                            </div>
                            <div className="md:col-span-9">
                                {item.kind === "education" ? (
                                    <>
                                        <h3 className="font-display text-2xl font-semibold tracking-tight">
                                            {item.entry.name}
                                        </h3>
                                        <p className="mt-1.5 text-[15px] font-medium">
                                            {item.entry.degree}
                                        </p>
                                        <p className="mt-1 font-mono text-xs text-muted">
                                            {item.entry.location}
                                        </p>
                                        <EducationDetails
                                            entry={item.entry}
                                            dict={education}
                                        />
                                    </>
                                ) : (
                                    <>
                                        <h3 className="font-display text-2xl font-semibold tracking-tight">
                                            {item.entry.name}
                                        </h3>
                                        <p className="mt-1.5 font-mono text-xs text-muted">
                                            {item.entry.role} ·{" "}
                                            {item.entry.location}
                                        </p>
                                        <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
                                            {item.entry.shortDescription}
                                        </p>
                                        {item.entry.highlights &&
                                            item.entry.highlights.length >
                                                0 && (
                                                <ul className="mt-4 max-w-2xl space-y-2">
                                                    {item.entry.highlights.map(
                                                        (highlight) => (
                                                            <li
                                                                key={highlight}
                                                                className="flex gap-3 text-[15px] leading-6"
                                                            >
                                                                <span
                                                                    className="font-mono text-accent-ink"
                                                                    aria-hidden="true"
                                                                >
                                                                    +
                                                                </span>
                                                                {highlight}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            )}
                                        {item.entry.gallery &&
                                            item.entry.gallery.length > 0 && (
                                                <div className="mt-5 flex flex-wrap gap-3">
                                                    {item.entry.gallery.map(
                                                        (shot) => (
                                                            <div
                                                                key={shot}
                                                                className="relative h-20 w-32 overflow-hidden border border-line bg-paper-deep"
                                                            >
                                                                <Image
                                                                    src={shot}
                                                                    alt=""
                                                                    fill
                                                                    sizes="128px"
                                                                    className="object-cover object-top"
                                                                />
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                    </>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>

                {/* Credentials */}
                <div id="experience" className="mt-16 scroll-mt-24 lg:mt-20">
                    <div className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4">
                        <h3 className="font-display text-3xl font-semibold tracking-tight">
                            {experience.credentialsTitle}
                        </h3>
                        <span className="shrink-0 font-mono text-xs text-muted">
                            {credentials.length}
                        </span>
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
                        {credentials.map((item) => (
                            <li
                                key={item.id}
                                className="border-b border-line py-5"
                            >
                                <a
                                    href={item.credentialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-start justify-between gap-4"
                                >
                                    <span>
                                        <span className="block text-[15px] font-semibold leading-6 decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                                            {item.name}
                                        </span>
                                        <span className="mt-1.5 block font-mono text-xs leading-5 text-muted">
                                            {item.issuer} · {item.dateEarned}
                                            {item.validUntil
                                                ? ` — ${item.validUntil}`
                                                : ""}
                                        </span>
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent-ink"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
