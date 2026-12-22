"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { dictionaries } from "@/app/lib/getDictionary";
import Image from "next/image";

export const FEATURED_PROJECT_IDS = [
    "opporcheck",
    "cardvault",
    "roborally",
    "rangkai",
    "signalbait",
    "phish-or-miss",
];

type ProjectProps = {
    project: typeof dictionaries.en.projects.list[number];
    dict: typeof dictionaries.en.projects;
    onClick: () => void;
    className?: string;
    layout?: "vertical" | "horizontal";
};

export default function ProjectCard({
    project,
    dict,
    onClick,
    className = "",
    layout = "vertical",
}: ProjectProps) {
    const params = useParams();
    const locale = params.locale as string;
    const isFeatured = FEATURED_PROJECT_IDS.includes(project.id);
    const isHorizontal = layout === "horizontal";

    return (
        <article
            className={`
                group
                flex
                h-full
                flex-col
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-sky-300
                hover:shadow-lg
                dark:border-slate-800
                dark:bg-slate-900/60
                dark:hover:border-sky-800
                ${isHorizontal ? "md:flex-row" : ""}
                ${className}
            `}
        >
            <div
                className={`relative h-52 w-full overflow-hidden ${
                    isHorizontal ? "md:h-auto md:min-h-80 md:w-[55%] md:shrink-0" : ""
                }`}
            >
                <Image
                    src={project.thumbnail}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {isFeatured && (
                    <span className="absolute left-3 top-3 rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                        {dict.labels.featured}
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                    {project.category} • {project.year}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                    {project.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-auto flex gap-2 pt-6">
                    <button
                        className="flex-1 cursor-pointer rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:hover:border-sky-500 dark:hover:text-sky-300"
                        onClick={onClick}
                    >
                        {dict.labels.view_details}
                    </button>
                    <Link
                        href={`/${locale}/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-sky-500"
                    >
                        {dict.labels.caseStudy}
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>
        </article>
    );
}
