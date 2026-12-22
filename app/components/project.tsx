"use client";

import { useState } from "react";
import { dictionaries } from "../lib/getDictionary";
import ProjectModal from "./projects/ProjectModal";
import ProjectGrid from "./projects/ProjectGrid";

type ProjectProps = {
    dict: typeof dictionaries.en.projects;
};

export default function Projects({ dict }: ProjectProps) {
    const [selectedProject, setSelectedProject] = useState<
        (typeof dict.list)[number] | null
    >(null);
    return (
        <section
            id="projects"
            className="
                mx-auto
                max-w-6xl
                px-6
                py-16
                scroll-mt-24
                sm:py-24
            "
        >
            <h2
                className="
                    mb-8
                    text-3xl
                    font-bold
                    tracking-tight
                    sm:text-4xl
                "
            >
                {dict.title}
            </h2>

            <ProjectGrid
                projects={dict.list}
                dict={dict}
                onProjectClick={setSelectedProject}
            />

            <ProjectModal
                project={selectedProject}
                dict={dict}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
