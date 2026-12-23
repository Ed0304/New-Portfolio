"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { dictionaries } from "@/app/lib/getDictionary";

export const FEATURED_PROJECT_IDS = [
    "opporcheck",
    "rangkai",
    "roborally",
];

type Project = typeof dictionaries.en.projects.list[number];

type SelectedWorkProps = {
    projects: Project[];
    dict: typeof dictionaries.en.projects;
};

const IMAGE_FIT: Record<string, string> = {
    "signalbait-mobile": "object-contain",
    treevisual: "object-cover object-center",
    "former-portfolio": "object-cover object-center",
};

function CaseMeta({ project }: { project: Project }) {
    return (
        <p className="font-mono text-xs text-muted">
            {project.category} · {project.year}
        </p>
    );
}

function ProblemOutcome({
    project,
    dict,
}: {
    project: Project;
    dict: typeof dictionaries.en.projects;
}) {
    return (
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                    {dict.labels.problem}
                </dt>
                <dd className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                    {project.details.problem}
                </dd>
            </div>
            <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                    {dict.labels.outcome}
                </dt>
                <dd className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                    {project.details.solution}
                </dd>
            </div>
        </dl>
    );
}

function CaseFooter({
    project,
    dict,
    locale,
}: {
    project: Project;
    dict: typeof dictionaries.en.projects;
    locale: string;
}) {
    return (
        <div className="mt-8">
            <p className="font-mono text-xs text-muted">
                <span className="uppercase tracking-widest">
                    {dict.labels.roleLabel}
                </span>{" "}
                — {project.role}
            </p>
            <p className="mt-2 line-clamp-2 font-mono text-xs leading-5 text-muted">
                {project.technologies.join(" / ")}
            </p>
            <Link
                href={`/${locale}/projects/${project.id}`}
                className="mt-6 inline-flex min-h-[48px] items-center gap-2 bg-ink px-7 text-sm font-semibold text-paper transition-colors hover:bg-accent-ink"
            >
                {dict.labels.readCaseStudy}
                <ArrowRight size={16} />
            </Link>
        </div>
    );
}

export default function SelectedWork({ projects, dict }: SelectedWorkProps) {
    const params = useParams();
    const locale = params.locale as string;

    const featured = FEATURED_PROJECT_IDS.map((id) =>
        projects.find((project) => project.id === id)
    ).filter((project): project is Project => Boolean(project));

    const [first, second, third] = featured;

    return (
        <div>
            {/* Case 01 — full-bleed wide image */}
            {first && (
                <article>
                    <div className="relative aspect-[16/8] w-full overflow-hidden border border-line bg-paper-deep">
                        <Image
                            src={first.thumbnail}
                            alt={first.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 72rem"
                            className={`${IMAGE_FIT[first.id] ?? "object-cover object-top"}`}
                        />
                    </div>
                    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <p className="font-mono text-xs text-accent-ink">
                                Case 01
                            </p>
                            <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                                {first.name}
                            </h3>
                            <div className="mt-3">
                                <CaseMeta project={first} />
                            </div>
                            <p className="mt-5 leading-7">
                                {first.description}
                            </p>
                        </div>
                        <div className="lg:col-span-6 lg:col-start-7">
                            <ProblemOutcome project={first} dict={dict} />
                            <CaseFooter
                                project={first}
                                dict={dict}
                                locale={locale}
                            />
                        </div>
                    </div>
                </article>
            )}

            {/* Case 02 — offset split, framed image right */}
            {second && (
                <article className="mt-20 border-t border-line pt-16 lg:mt-24">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <p className="font-mono text-xs text-accent-ink">
                                Case 02
                            </p>
                            <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance">
                                {second.name}
                            </h3>
                            <div className="mt-3">
                                <CaseMeta project={second} />
                            </div>
                            <p className="mt-5 leading-7">
                                {second.description}
                            </p>
                            <div className="mt-8">
                                <ProblemOutcome
                                    project={second}
                                    dict={dict}
                                />
                            </div>
                            <CaseFooter
                                project={second}
                                dict={dict}
                                locale={locale}
                            />
                        </div>
                        <div className="lg:col-span-6 lg:col-start-7">
                            <div className="print-frame relative aspect-[4/3] overflow-hidden bg-paper-deep lg:mt-16">
                                <Image
                                    src={second.thumbnail}
                                    alt={second.name}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40rem"
                                    className={`${IMAGE_FIT[second.id] ?? "object-cover object-top"}`}
                                />
                            </div>
                            <p className="mt-3 font-mono text-[11px] text-muted lg:ml-2">
                                Fig. 02 — {second.name}
                            </p>
                        </div>
                    </div>
                </article>
            )}

            {/* Case 03 — narrow image left, text right */}
            {third && (
                <article className="mt-20 border-t border-line pt-16 lg:mt-24">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            <div className="relative aspect-[16/10] overflow-hidden border border-line bg-paper-deep">
                                <Image
                                    src={third.thumbnail}
                                    alt={third.name}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 36rem"
                                    className={`${IMAGE_FIT[third.id] ?? "object-cover object-top"}`}
                                />
                            </div>
                            <p className="mt-3 font-mono text-[11px] text-muted">
                                Fig. 03 — {third.name}
                            </p>
                        </div>
                        <div className="lg:col-span-5 lg:col-start-8">
                            <p className="font-mono text-xs text-accent-ink">
                                Case 03
                            </p>
                            <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance">
                                {third.name}
                            </h3>
                            <div className="mt-3">
                                <CaseMeta project={third} />
                            </div>
                            <p className="mt-5 leading-7">
                                {third.description}
                            </p>
                            <div className="mt-8">
                                <ProblemOutcome project={third} dict={dict} />
                            </div>
                            <CaseFooter
                                project={third}
                                dict={dict}
                                locale={locale}
                            />
                        </div>
                    </div>
                </article>
            )}
        </div>
    );
}
