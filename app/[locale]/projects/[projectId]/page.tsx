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

export default async function ProjectCaseStudy({
    params,
}: {
    params: Promise<{ locale: string; projectId: string }>;
}) {
    const { locale, projectId } = await params;
    const { dict, project } = findProject(locale, projectId);

    if (!project) notFound();

    const labels = dict.projects.labels;

    const sections = [
        { title: labels.overview, body: project.details.overview },
        { title: labels.problem, body: project.details.problem },
        { title: labels.solution, body: project.details.solution },
    ].filter((section) => section.body);

    return (
        <div className="flex min-h-screen flex-col bg-paper text-ink transition-colors duration-300">
            <Header dict={dict.header} />

            <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 lg:py-16">
                <Link
                    href={`/${locale}#projects`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent-ink"
                >
                    <ArrowLeft size={15} />
                    {labels.backToProjects}
                </Link>

                <header className="mt-8 border-t-2 border-ink pt-6">
                    <p className="font-mono text-xs text-accent-ink">
                        {labels.caseStudy}
                    </p>
                    <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                        {project.name}
                    </h1>
                    <p className="mt-4 font-mono text-xs text-muted">
                        {project.category} · {project.year} · {project.role}
                    </p>
                    {"event" in project && project.event && (
                        <p className="mt-4 inline-block bg-paper-deep px-3 py-1.5 font-mono text-xs text-accent-ink">
                            ★ {project.event.name}
                            {"track" in project.event && project.event.track
                                ? ` · ${project.event.track}`
                                : ""}
                        </p>
                    )}
                </header>

                <div className="mt-10">
                    <ScreenshotCarousel
                        screenshots={project.screenshots}
                        emptyLabel={labels.noScreenshots}
                        previousLabel={labels.previousImage}
                        nextLabel={labels.nextImage}
                    />
                </div>

                <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Main column */}
                    <div className="lg:col-span-8">
                        {sections.map((section) => (
                            <section
                                key={section.title}
                                className="border-t border-line py-8 first:border-t-2 first:border-ink first:pt-6"
                            >
                                <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                    {section.title}
                                </h2>
                                <p className="mt-4 max-w-2xl leading-8">
                                    {section.body}
                                </p>
                            </section>
                        ))}

                        {project.details.features.length > 0 && (
                            <section className="border-t border-line py-8">
                                <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                    {labels.features}
                                </h2>
                                <ul className="mt-4 max-w-2xl space-y-2.5">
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
                            <section className="border-t border-line py-8">
                                <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                    {labels.challenges}
                                </h2>
                                <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-6">
                                    {project.details.challenges.map(
                                        (challenge) => (
                                            <li
                                                key={challenge}
                                                className="leading-7 text-muted"
                                            >
                                                {challenge}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </section>
                        )}

                        {project.details.lessons.length > 0 && (
                            <section className="border-t border-b border-line py-8">
                                <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                    {labels.lessons}
                                </h2>
                                <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-6">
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
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4">
                        <div className="border-t-2 border-ink pt-6 lg:sticky lg:top-28">
                            <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {labels.technologies}
                            </h2>
                            <p className="mt-3 font-mono text-xs leading-6 text-muted">
                                {project.technologies.join(" / ")}
                            </p>

                            {project.services.length > 0 && (
                                <>
                                    <h2 className="mt-8 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                        {labels.services}
                                    </h2>
                                    <p className="mt-3 font-mono text-xs leading-6 text-muted">
                                        {project.services.join(" / ")}
                                    </p>
                                </>
                            )}

                            <h2 className="mt-8 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                                {labels.links}
                            </h2>
                            <ul className="mt-3 space-y-1 border-b border-line pb-6">
                                {project.links.github && (
                                    <li>
                                        <a
                                            href={project.links.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium transition-colors hover:text-accent-ink"
                                        >
                                            <FaGithub size={16} />
                                            {labels.github}
                                        </a>
                                    </li>
                                )}
                                {project.links.demo && (
                                    <li>
                                        <a
                                            href={project.links.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium transition-colors hover:text-accent-ink"
                                        >
                                            <ExternalLink size={16} />
                                            {labels.demo}
                                        </a>
                                    </li>
                                )}
                                {project.links.download && (
                                    <li>
                                        <a
                                            href={project.links.download}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium transition-colors hover:text-accent-ink"
                                        >
                                            <Download size={16} />
                                            {labels.download}
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </aside>
                </div>
            </main>

            <Footer dict={dict.footer} nav={dict.header} locale={locale} />
        </div>
    );
}
