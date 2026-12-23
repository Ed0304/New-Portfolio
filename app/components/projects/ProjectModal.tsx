"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { dictionaries } from "@/app/lib/getDictionary";
import ScreenshotCarousel from "./ScreenshotCarousel";
import { useEffect } from "react";
import {
    X,
    Download,
    ExternalLink,
    BookOpen,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

type ProjectModalProps = {
    project: typeof dictionaries.en.projects.list[number] | null;
    dict: typeof dictionaries.en.projects;
    onClose: () => void;
};

export default function ProjectModal({
    project,
    dict,
    onClose,
}: ProjectModalProps) {
    const params = useParams();
    const locale = params.locale as string;

    useEffect(() => {
        if (!project) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleEscape);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [project, onClose]);

    if (!project) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
        >
            <div
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={project.name}
                className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-line bg-paper shadow-[8px_8px_0_0_var(--color-accent)]"
            >
                <div className="border-b border-line p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="font-mono text-xs text-muted">
                                {project.category} · {project.year} ·{" "}
                                {project.role}
                            </p>
                            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                                {project.name}
                            </h2>
                            {"event" in project && project.event && (
                                <p className="mt-3 inline-block bg-paper-deep px-3 py-1.5 font-mono text-xs text-accent-ink">
                                    ★ {project.event.name}
                                    {"track" in project.event &&
                                    project.event.track
                                        ? ` · ${project.event.track}`
                                        : ""}
                                </p>
                            )}
                        </div>
                        <button
                            onClick={onClose}
                            aria-label={dict.labels.close}
                            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-line transition-colors hover:border-ink hover:text-accent-ink"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <div className="p-6 sm:p-8">
                    <ScreenshotCarousel
                        screenshots={project.screenshots}
                        emptyLabel={dict.labels.noScreenshots}
                        previousLabel={dict.labels.previousImage}
                        nextLabel={dict.labels.nextImage}
                    />

                    {project.details.overview && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.overview}
                            </h3>
                            <p className="mt-3 leading-7">
                                {project.details.overview}
                            </p>
                        </section>
                    )}

                    {project.details.problem && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.problem}
                            </h3>
                            <p className="mt-3 leading-7">
                                {project.details.problem}
                            </p>
                        </section>
                    )}

                    {project.details.solution && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.solution}
                            </h3>
                            <p className="mt-3 leading-7">
                                {project.details.solution}
                            </p>
                        </section>
                    )}

                    <section className="mt-8 border-t border-line pt-6">
                        <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                            {dict.labels.technologies}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="border border-line px-2.5 py-1 font-mono text-xs"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>

                    {project.services.length > 0 && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.services}
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.services.map((service) => (
                                    <span
                                        key={service}
                                        className="border border-line bg-paper-deep px-2.5 py-1 font-mono text-xs"
                                    >
                                        {service}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {project.details.features.length > 0 && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.features}
                            </h3>
                            <ul className="mt-3 space-y-2.5">
                                {project.details.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="leading-7 text-muted"
                                    >
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {project.details.challenges.length > 0 && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.challenges}
                            </h3>
                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                {project.details.challenges.map((challenge) => (
                                    <li
                                        key={challenge}
                                        className="leading-7 text-muted"
                                    >
                                        {challenge}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {project.details.lessons.length > 0 && (
                        <section className="mt-8 border-t border-line pt-6">
                            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {dict.labels.lessons}
                            </h3>
                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                {project.details.lessons.map((lesson) => (
                                    <li
                                        key={lesson}
                                        className="leading-7 text-muted"
                                    >
                                        {lesson}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <section className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                        <Link
                            href={`/${locale}/projects/${project.id}`}
                            className="inline-flex min-h-[48px] items-center gap-2 bg-ink px-6 text-sm font-semibold text-paper transition-colors hover:bg-accent-ink"
                        >
                            <BookOpen size={17} />
                            <span>{dict.labels.caseStudy}</span>
                        </Link>

                        {project.links.github && (
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center gap-2 border border-line px-5 text-sm font-medium transition-colors hover:border-ink hover:text-accent-ink"
                            >
                                <FaGithub size={17} />
                                <span>{dict.labels.github}</span>
                            </a>
                        )}

                        {project.links.demo && (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center gap-2 border border-line px-5 text-sm font-medium transition-colors hover:border-ink hover:text-accent-ink"
                            >
                                <ExternalLink size={17} />
                                <span>{dict.labels.demo}</span>
                            </a>
                        )}

                        {project.links.download && (
                            <a
                                href={project.links.download}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[48px] items-center gap-2 border border-line px-5 text-sm font-medium transition-colors hover:border-ink hover:text-accent-ink"
                            >
                                <Download size={17} />
                                <span>{dict.labels.download}</span>
                            </a>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
