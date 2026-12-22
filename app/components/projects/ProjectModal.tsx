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
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/60
                p-4
                sm:p-6
            "
        >
            {/* Modal */}
            <div
                onClick={(event) => event.stopPropagation()}
                className="
                    w-full
                    max-w-5xl
                    max-h-[90vh]
                    overflow-y-auto
                    rounded-3xl
                    bg-white
                    p-6
                    shadow-2xl
                    dark:bg-slate-900
                    sm:p-8
                "
            >

                {/* ================= Header ================= */}

                <div className="flex items-start justify-between">

                    <div>

                        <h2 className="text-2xl font-bold sm:text-3xl">
                            {project.name}
                        </h2>

                        <p className="mt-2 text-slate-600 dark:text-slate-300">
                            {project.category} • {project.year} • {project.role}
                        </p>

                        {"event" in project && project.event && (
                            <div
                                className="
                                    mt-4
                                    inline-flex
                                    rounded-full
                                    bg-sky-100
                                    px-4
                                    py-2
                                    text-sm
                                    font-medium
                                    text-sky-800
                                    dark:bg-sky-950/70
                                    dark:text-sky-200
                                "
                            >
                                🏆 {project.event.name}{"track" in project.event && project.event.track ? ` • ${project.event.track}` : ""}
                            </div>
                        )}

                    </div>

                    <button
                        onClick={onClose}
                        aria-label={dict.labels.close}
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            cursor-pointer
                            items-center
                            justify-center
                            rounded-full
                            transition-all
                            duration-200
                            hover:bg-slate-200
                            hover:scale-110
                            active:scale-95
                            dark:hover:bg-slate-700
                        "
                    >
                        <X size={24}/>
                    </button>

                </div>

                {/* ================= Carousel ================= */}

                <div className="mt-8">
                    <ScreenshotCarousel
                        screenshots={project.screenshots}
                        emptyLabel={dict.labels.noScreenshots}
                        previousLabel={dict.labels.previousImage}
                        nextLabel={dict.labels.nextImage}
                    />
                </div>

                <hr className="my-8 border-slate-200 dark:border-slate-800"/>

                {/* ================= Overview ================= */}

                {project.details.overview && (

                    <section>

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.overview}
                        </h3>

                        <p className="leading-7 text-slate-600 dark:text-slate-300">
                            {project.details.overview}
                        </p>

                    </section>

                )}

                {/* ================= Problem ================= */}

                {project.details.problem && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.problem}
                        </h3>

                        <p className="leading-7 text-slate-600 dark:text-slate-300">
                            {project.details.problem}
                        </p>

                    </section>

                )}

                {/* ================= Solution ================= */}

                {project.details.solution && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.solution}
                        </h3>

                        <p className="leading-7 text-slate-600 dark:text-slate-300">
                            {project.details.solution}
                        </p>

                    </section>

                )}

                <hr className="my-8 border-slate-200 dark:border-slate-800"/>

                {/* ================= Technologies ================= */}

                <section>

                    <h3 className="mb-3 text-xl font-semibold">
                        {dict.labels.technologies}
                    </h3>

                    <div className="flex flex-wrap gap-2">

                        {project.technologies.map((tech) => (

                            <span
                                key={tech}
                                className="
                                    rounded-full
                                    bg-slate-100
                                    px-3
                                    py-1
                                    text-sm
                                    font-medium
                                    text-slate-700
                                    dark:bg-slate-800
                                    dark:text-slate-200
                                "
                            >
                                {tech}
                            </span>

                        ))}

                    </div>

                </section>

                {/* ================= Services ================= */}

                {project.services.length > 0 && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.services}
                        </h3>

                        <div className="flex flex-wrap gap-2">

                            {project.services.map((service) => (

                                <span
                                    key={service}
                                    className="
                                        rounded-full
                                        bg-blue-100
                                        px-3
                                        py-1
                                        text-sm
                                        font-medium
                                        text-blue-700
                                        dark:bg-blue-900/30
                                        dark:text-blue-300
                                    "
                                >
                                    {service}
                                </span>

                            ))}

                        </div>

                    </section>

                )}

                {/* ================= Features ================= */}

                {project.details.features.length > 0 && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.features}
                        </h3>

                        <ul className="space-y-3">

                            {project.details.features.map((feature) => (

                                <li
                                    key={feature}
                                    className="leading-7 text-slate-600 dark:text-slate-300"
                                >
                                    {feature}
                                </li>

                            ))}

                        </ul>

                    </section>

                )}

                {/* ================= Challenges ================= */}

                {project.details.challenges.length > 0 && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.challenges}
                        </h3>

                        <ul className="list-disc space-y-2 pl-6">

                            {project.details.challenges.map((challenge) => (

                                <li
                                    key={challenge}
                                    className="text-slate-600 dark:text-slate-300"
                                >
                                    {challenge}
                                </li>

                            ))}

                        </ul>

                    </section>

                )}

                {/* ================= Lessons ================= */}

                {project.details.lessons.length > 0 && (

                    <section className="mt-8">

                        <h3 className="mb-3 text-xl font-semibold">
                            {dict.labels.lessons}
                        </h3>

                        <ul className="list-disc space-y-2 pl-6">

                            {project.details.lessons.map((lesson) => (

                                <li
                                    key={lesson}
                                    className="text-slate-600 dark:text-slate-300"
                                >
                                    {lesson}
                                </li>

                            ))}

                        </ul>

                    </section>

                )}

                {/* ================= Responsibilities ================= */}

                <hr className="my-8 border-slate-200 dark:border-slate-800"/>

                {/* ================= Links ================= */}

                <section className="flex flex-wrap gap-4">

                    <Link
                        href={`/${locale}/projects/${project.id}`}
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-lg
                            bg-sky-600
                            px-4
                            py-2
                            font-medium
                            text-white
                            shadow-sm
                            transition-colors
                            hover:bg-sky-500
                        "
                    >
                        <BookOpen size={18}/>
                        <span>{dict.labels.caseStudy}</span>
                    </Link>

                    {project.links.github && (

                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex
                                items-center
                                gap-2
                                rounded-lg
                                border
                                px-4
                                py-2
                                transition-colors
                                hover:bg-slate-100
                                dark:hover:bg-slate-800
                            "
                        >
                            <FaGithub size={18}/>
                            <span>{dict.labels.github}</span>
                        </a>

                    )}

                    {project.links.demo && (

                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex
                                items-center
                                gap-2
                                rounded-lg
                                border
                                px-4
                                py-2
                                transition-colors
                                hover:bg-slate-100
                                dark:hover:bg-slate-800
                            "
                        >
                            <ExternalLink size={18}/>
                            <span>{dict.labels.demo}</span>
                        </a>

                    )}

                    {project.links.download && (

                        <a
                            href={project.links.download}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex
                                items-center
                                gap-2
                                rounded-lg
                                border
                                px-4
                                py-2
                                transition-colors
                                hover:bg-slate-100
                                dark:hover:bg-slate-800
                            "
                        >
                            <Download size={18}/>
                            <span>{dict.labels.download}</span>
                        </a>

                    )}

                </section>

            </div>
        </div>
    );
}