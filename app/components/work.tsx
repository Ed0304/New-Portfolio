"use client";

import { useState } from "react";
import { dictionaries } from "../lib/getDictionary";
import SectionHeading from "./section-heading";
import SelectedWork from "./selected-work";
import ProjectIndex from "./project-index";
import ProjectModal from "./projects/ProjectModal";

type WorkProps = {
    dict: typeof dictionaries.en.projects;
};

export default function Work({ dict }: WorkProps) {
    const [selectedProject, setSelectedProject] = useState<
        (typeof dict.list)[number] | null
    >(null);

    const years = dict.list.map((project) => project.year);
    const span = `${Math.min(...years)} — ${Math.max(...years)}`;

    return (
        <section id="projects" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                <SectionHeading
                    index="01"
                    title={dict.labels.selectedWork}
                    meta={span}
                />
                <div className="mt-10 lg:mt-14">
                    <SelectedWork projects={dict.list} dict={dict} />
                </div>
                <ProjectIndex
                    projects={dict.list}
                    dict={dict}
                    onProjectClick={setSelectedProject}
                />
            </div>

            <ProjectModal
                project={selectedProject}
                dict={dict}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
