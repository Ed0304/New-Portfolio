"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { dictionaries } from "@/app/lib/getDictionary";
import Image from "next/image";

export const FEATURED_PROJECT_IDS = [
    "opporcheck",
    "rangkai",
    "roborally",
];

const MAX_VISIBLE_TECH = 4;

/**
 * Per-project thumbnail crop. Most screenshots are desktop web captures
 * with the key headline near the top, so `object-top` keeps it visible
 * inside the 16/10 frame. Centered compositions and the portrait mobile
 * screenshots get their own fit instead.
 */
const IMAGE_FIT: Record<string, string> = {
    "signalbait-mobile": "object-contain",
    treevisual: "object-cover object-center",
    "former-portfolio": "object-cover object-center",
};

const DEFAULT_IMAGE_FIT = "object-cover object-top";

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
    const imageFit = IMAGE_FIT[project.id] ?? DEFAULT_IMAGE_FIT;
    const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
    const hiddenTechCount =
        project.technologies.length - visibleTech.length;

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
                ${isHorizontal ? "md:flex-row md:items-center" : ""}
                ${className}
            `}
        >
            <div
                className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800 ${
                    isHorizontal ? "md:w-[55%]" : ""
                }`}
            >
                <Image
                    src={project.thumbnail}
                    alt={project.name}
                    fill
                    sizes={
                        isHorizontal
                            ? "(max-width: 768px) 100vw, 55vw"
                            : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    }
                    className={`${imageFit} transition-transform duration-500 group-hover:scale-[1.03]`}
                />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                        {project.category} • {project.year}
                    </p>
                    {isFeatured && (
                        <span className="rounded-full bg-sky-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {dict.labels.featured}
                        </span>
                    )}
                </div>

                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                    {project.name}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {visibleTech.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            {tech}
                        </span>
                    ))}
                    {hiddenTechCount > 0 && (
                        <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                            {dict.labels.moreTech.replace(
                                "{count}",
                                String(hiddenTechCount)
                            )}
                        </span>
                    )}
                </div>

                <div className="mt-auto pt-6">
                    <button
                        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-500"
                        onClick={onClick}
                    >
                        {dict.labels.view_details}
                        <ArrowRight size={16} />
                    </button>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                        <Link
                            href={`/${locale}/projects/${project.id}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-sky-700 transition-colors hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-400"
                        >
                            {dict.labels.caseStudy}
                            <ArrowUpRight size={16} />
                        </Link>
                        {project.links.github && (
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.name} ${dict.labels.github}`}
                                className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                            >
                                <FaGithub size={16} />
                                {dict.labels.github}
                            </a>
                        )}
                        {project.links.demo && (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.name} ${dict.labels.demo}`}
                                className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                            >
                                <ExternalLink size={16} />
                                {dict.labels.demo}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
