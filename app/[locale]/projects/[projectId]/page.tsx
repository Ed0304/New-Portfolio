import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Header from "../../../components/header";
import Footer from "../../../components/footer";
import ScreenshotCarousel from "../../../components/projects/ScreenshotCarousel";
import {
    getDictionary,
    dictionaries,
} from "../../../lib/getDictionary";

type Project = (typeof dictionaries.en.projects.list)[number];

const LOCALES = ["en", "ja", "id", "zh"] as const;

export function generateStaticParams() {
    return LOCALES.flatMap((locale) =>
        dictionaries.en.projects.list.map((project) => ({
            locale,
            projectId: project.id,
        }))
    );
}

function findProject(locale: string, projectId: string) {
    const dict = getDictionary(locale as keyof typeof dictionaries);
    const project = dict.projects.list.find(
        (item) => item.id === projectId
    ) as unknown as Project | undefined;
    return { dict, project };
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; projectId: string }>;
}): Promise<Metadata> {
    const { locale, projectId } = await params;
    const { project } = findProject(locale, projectId);
    if (!project) return {};
    return {
        title: `${project.name} | Edbert Taidy`,
        description: project.description,
    };
}

const sectionTitleClass = "mb-3 text-xl font-semibold";
const bodyTextClass = "leading-7 text-slate-600 dark:text-slate-300";
const chipClass =
    "rounded-full bg-slate-100 px-3 py-1 text-sm font-medium dark:bg-slate-800";
const linkButtonClass =
    "flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:hover:border-sky-500 dark:hover:text-sky-300";

export default async function ProjectCaseStudy({
    params,
}: {
    params: Promise<{ locale: string; projectId: string }>;
}) {
    const { locale, projectId } = await params;
    const { dict, project } = findProject(locale, projectId);

    if (!project) notFound();

    const labels = dict.projects.labels;

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
            <Header dict={dict.header} />

            <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
                <Link
                    href={`/${locale}#projects`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 transition-colors hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-400"
                >
                    <ArrowLeft size={16} />
                    {labels.backToProjects}
                </Link>

                <header className="mt-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        {project.name}
                    </h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">
                        {project.category} • {project.year} • {project.role}
                    </p>
                    {"event" in project && project.event && (
                        <div className="mt-4 inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-medium text-sky-800 dark:bg-sky-950/70 dark:text-sky-200">
                            🏆 {project.event.name}
                            {"track" in project.event && project.event.track
                                ? ` • ${project.event.track}`
                                : ""}
                        </div>
                    )}
                </header>

                <div className="mt-8">
                    <ScreenshotCarousel
                        screenshots={project.screenshots}
                        emptyLabel={labels.noScreenshots}
                        previousLabel={labels.previousImage}
                        nextLabel={labels.nextImage}
                    />
                </div>

                <hr className="my-8 border-slate-200 dark:border-slate-800" />

                {project.details.overview && (
                    <section>
                        <h2 className={sectionTitleClass}>
                            {labels.overview}
                        </h2>
                        <p className={bodyTextClass}>
                            {project.details.overview}
                        </p>
                    </section>
                )}

                {project.details.problem && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.problem}
                        </h2>
                        <p className={bodyTextClass}>
                            {project.details.problem}
                        </p>
                    </section>
                )}

                {project.details.solution && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.solution}
                        </h2>
                        <p className={bodyTextClass}>
                            {project.details.solution}
                        </p>
                    </section>
                )}

                <hr className="my-8 border-slate-200 dark:border-slate-800" />

                <section>
                    <h2 className={sectionTitleClass}>
                        {labels.technologies}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span key={tech} className={chipClass}>
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {project.services.length > 0 && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.services}
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {project.services.map((service) => (
                                <span
                                    key={service}
                                    className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800 dark:bg-sky-950/70 dark:text-sky-200"
                                >
                                    {service}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {project.details.features.length > 0 && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.features}
                        </h2>
                        <ul className="space-y-3">
                            {project.details.features.map((feature) => (
                                <li key={feature} className={bodyTextClass}>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {project.details.challenges.length > 0 && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.challenges}
                        </h2>
                        <ul className="list-disc space-y-2 pl-6">
                            {project.details.challenges.map((challenge) => (
                                <li key={challenge} className={bodyTextClass}>
                                    {challenge}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {project.details.lessons.length > 0 && (
                    <section className="mt-8">
                        <h2 className={sectionTitleClass}>
                            {labels.lessons}
                        </h2>
                        <ul className="list-disc space-y-2 pl-6">
                            {project.details.lessons.map((lesson) => (
                                <li key={lesson} className={bodyTextClass}>
                                    {lesson}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <hr className="my-8 border-slate-200 dark:border-slate-800" />

                <section className="flex flex-wrap gap-4">
                    {project.links.github && (
                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkButtonClass}
                        >
                            <FaGithub size={18} />
                            <span>{labels.github}</span>
                        </a>
                    )}

                    {project.links.demo && (
                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkButtonClass}
                        >
                            <ExternalLink size={18} />
                            <span>{labels.demo}</span>
                        </a>
                    )}

                    {project.links.download && (
                        <a
                            href={project.links.download}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkButtonClass}
                        >
                            <Download size={18} />
                            <span>{labels.download}</span>
                        </a>
                    )}
                </section>
            </main>

            <Footer dict={dict.footer} />
        </div>
    );
}
