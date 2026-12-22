"use client";

import { dictionaries } from "@/app/lib/getDictionary";
import ProjectCard, { FEATURED_PROJECT_IDS } from "./ProjectCard";

type Project = typeof dictionaries.en.projects.list[number];

type ProjectGridProps = {
    projects: Project[];
    dict: typeof dictionaries.en.projects;
    onProjectClick: (project: Project) => void;
};

export default function ProjectGrid({
    projects,
    dict,
    onProjectClick,
}: ProjectGridProps) {
    const featured = FEATURED_PROJECT_IDS.map((id) =>
        projects.find((project) => project.id === id)
    ).filter((project): project is Project => Boolean(project));

    const rest = projects.filter(
        (project) => !FEATURED_PROJECT_IDS.includes(project.id)
    );

    const ordered = [...featured, ...rest];

    return (
        <div
            className="
                grid
                grid-cols-1
                gap-6
                md:grid-cols-2
                lg:grid-cols-3
            "
        >
            {ordered.map((project, index) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    dict={dict}
                    onClick={() => onProjectClick(project)}
                    layout={index === 0 ? "horizontal" : "vertical"}
                    className={
                        index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                    }
                />
            ))}
        </div>
    );
}
