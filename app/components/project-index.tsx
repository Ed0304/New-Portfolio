"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { dictionaries } from "@/app/lib/getDictionary";
import { FEATURED_PROJECT_IDS } from "./selected-work";

type Project = typeof dictionaries.en.projects.list[number];

type ProjectIndexProps = {
    projects: Project[];
    dict: typeof dictionaries.en.projects;
    onProjectClick: (project: Project) => void;
};

export default function ProjectIndex({
    projects,
    dict,
    onProjectClick,
}: ProjectIndexProps) {
    const params = useParams();
    const locale = params.locale as string;

    const entries = projects.filter(
        (project) => !FEATURED_PROJECT_IDS.includes(project.id)
    );

    if (entries.length === 0) return null;

    return (
        <div className="mt-20 lg:mt-24">
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4">
                <h3 className="font-display text-3xl font-semibold tracking-tight">
                    {dict.labels.projectIndex}
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted">
                    {entries.length} / {projects.length}
                </span>
            </div>

            <ul className="mt-2">
                {entries.map((project, i) => (
                    <li
                        key={project.id}
                        className="border-b border-line transition-colors first:border-t-0 hover:bg-paper-deep/60"
                    >
                        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-4 sm:gap-5">
                            <span className="font-mono text-xs text-accent-ink">
                                {String(i + 4).padStart(2, "0")}
                            </span>
                            <button
                                onClick={() => onProjectClick(project)}
                                aria-label={`${dict.labels.view_details}: ${project.name}`}
                                className="min-w-0 cursor-pointer text-left"
                            >
                                <span className="block truncate text-[15px] font-semibold sm:text-base">
                                    {project.name}
                                </span>
                                <span className="mt-1 block truncate font-mono text-xs text-muted">
                                    {project.category} · {project.year} ·{" "}
                                    {project.technologies
                                        .slice(0, 3)
                                        .join(" / ")}
                                </span>
                            </button>
                            <span className="flex items-center gap-2">
                                <button
                                    onClick={() => onProjectClick(project)}
                                    className="hidden min-h-[44px] items-center px-2 text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent sm:inline-flex"
                                >
                                    {dict.labels.view_details}
                                </button>
                                <Link
                                    href={`/${locale}/projects/${project.id}`}
                                    aria-label={`${project.name}: ${dict.labels.caseStudy}`}
                                    title={dict.labels.caseStudy}
                                    className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink hover:text-accent-ink"
                                >
                                    <ArrowUpRight size={17} />
                                </Link>
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
