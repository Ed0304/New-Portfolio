"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { dictionaries } from "@/app/lib/getDictionary";
import ProjectCard, { FEATURED_PROJECT_IDS } from "./ProjectCard";

type Project = typeof dictionaries.en.projects.list[number];

type ProjectGridProps = {
    projects: Project[];
    dict: typeof dictionaries.en.projects;
    onProjectClick: (project: Project) => void;
};

const INITIAL_VISIBLE_COUNT = 6;

export default function ProjectGrid({
    projects,
    dict,
    onProjectClick,
}: ProjectGridProps) {
    const params = useParams();
    const locale = params.locale as string;
    const [expanded, setExpanded] = useState(false);

    const featured = FEATURED_PROJECT_IDS.map((id) =>
        projects.find((project) => project.id === id)
    ).filter((project): project is Project => Boolean(project));

    const [lead, ...secondaryFeatured] = featured;

    const visibleProjects = expanded
        ? projects
        : projects.slice(0, INITIAL_VISIBLE_COUNT);

    return (
        <div>
            {/* Featured */}
            {featured.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        {dict.labels.featuredProjects}
                    </h3>
                    <div className="mt-4 space-y-6">
                        {lead && (
                            <ProjectCard
                                project={lead}
                                dict={dict}
                                onClick={() => onProjectClick(lead)}
                                layout="horizontal"
                            />
                        )}
                        {secondaryFeatured.length > 0 && (
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                {secondaryFeatured.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        project={project}
                                        dict={dict}
                                        onClick={() =>
                                            onProjectClick(project)
                                        }
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* All projects */}
            <div className="mt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        {dict.labels.allProjects}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        {projects.length}
                    </p>
                </div>

                <ul className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                    {visibleProjects.map((project) => (
                        <li key={project.id}>
                            <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
                                <button
                                    onClick={() => onProjectClick(project)}
                                    aria-label={`${dict.labels.view_details}: ${project.name}`}
                                    className="relative h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-slate-100 sm:h-16 sm:w-28 dark:bg-slate-800"
                                >
                                    <Image
                                        src={project.thumbnail}
                                        alt=""
                                        fill
                                        sizes="112px"
                                        className="object-cover object-top"
                                    />
                                </button>
                                <button
                                    onClick={() => onProjectClick(project)}
                                    className="min-w-0 flex-1 cursor-pointer text-left"
                                >
                                    <span className="block truncate text-[15px] font-semibold text-slate-900 dark:text-white">
                                        {project.name}
                                    </span>
                                    <span className="mt-0.5 block truncate text-[13px] text-slate-600 dark:text-slate-400">
                                        {project.category} • {project.year}
                                    </span>
                                    <span className="mt-0.5 block truncate text-xs text-slate-600 dark:text-slate-400">
                                        {project.technologies
                                            .slice(0, 3)
                                            .join(" · ")}
                                    </span>
                                </button>
                                <Link
                                    href={`/${locale}/projects/${project.id}`}
                                    aria-label={`${project.name}: ${dict.labels.caseStudy}`}
                                    title={dict.labels.caseStudy}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-400"
                                >
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>

                {projects.length > INITIAL_VISIBLE_COUNT && (
                    <button
                        onClick={() => setExpanded(!expanded)}
                        aria-expanded={expanded}
                        className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold transition hover:border-sky-400 hover:text-sky-700 sm:w-auto sm:px-6 dark:border-slate-700 dark:hover:border-sky-500 dark:hover:text-sky-300"
                    >
                        {expanded ? dict.labels.showLess : dict.labels.showAll}
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                    </button>
                )}
            </div>
        </div>
    );
}
