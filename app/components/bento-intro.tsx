"use client";

import { motion } from "motion/react";
import {
    GraduationCap,
    Lightbulb,
    Code2,
    Award,
    User,
    ArrowRight,
} from "lucide-react";
import { dictionaries } from "../lib/getDictionary";

type BentoIntroProps = {
    hero: typeof dictionaries.en.hero;
    education: typeof dictionaries.en.education;
    experience: typeof dictionaries.en.experience;
    projects: typeof dictionaries.en.projects;
};

const cardClass =
    "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60";

const titleClass =
    "flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300";

const CERT_TYPES = ["Certification", "Sertifikasi", "資格", "证书"];

export default function BentoIntro({
    hero,
    education,
    experience,
    projects,
}: BentoIntroProps) {
    const featuredEducation = education.education[0];

    const stack = Array.from(
        new Set(projects.list.flatMap((project) => project.technologies))
    ).slice(0, 12);

    const achievements = experience.list
        .filter((item) => CERT_TYPES.includes(item.type))
        .slice(0, 4);

    const fadeUp = (index: number) => ({
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.5, delay: index * 0.08 },
    });

    return (
        <section
            id="about"
            aria-label={hero.aboutTitle}
            className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10 lg:py-16"
        >
            <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
                {hero.aboutTitle}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {/* About */}
                <motion.div {...fadeUp(0)} className={`${cardClass} md:col-span-2 lg:col-span-1 lg:row-span-2`}>
                    <h3 className={titleClass}>
                        <User size={16} className="text-sky-600 dark:text-sky-400" />
                        {hero.aboutTitle}
                    </h3>
                    <p className="mt-5 text-2xl font-bold tracking-tight">
                        {hero.name.replace("\n", " ")}
                    </p>
                    <p className="mt-1 font-medium text-slate-600 dark:text-slate-300">
                        {hero.title}
                    </p>
                    <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                        {hero.description}
                    </p>
                </motion.div>

                {/* Interests */}
                <motion.div {...fadeUp(1)} className={cardClass}>
                    <h3 className={titleClass}>
                        <Lightbulb size={16} className="text-sky-600 dark:text-sky-400" />
                        {hero.interestsTitle}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {hero.interests.map((interest) => (
                            <span
                                key={interest}
                                className="rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/60 dark:text-sky-200"
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Education summary */}
                <motion.div {...fadeUp(2)} className={`${cardClass} flex flex-col`}>
                    <h3 className={titleClass}>
                        <GraduationCap size={16} className="text-sky-600 dark:text-sky-400" />
                        {education.title}
                    </h3>
                    <p className="mt-5 text-lg font-semibold">
                        {featuredEducation.name}
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                        {featuredEducation.degree}
                    </p>
                    {"award" in featuredEducation && featuredEducation.award && (
                        <p className="mt-2 text-sm font-medium text-sky-700 dark:text-sky-300">
                            🏅 {featuredEducation.award}
                        </p>
                    )}
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {featuredEducation.period} • {featuredEducation.location}
                    </p>
                    <a
                        href="#education"
                        className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-4 text-sm font-medium text-sky-700 transition-colors hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-400"
                    >
                        {education.viewAll}
                        <ArrowRight size={16} />
                    </a>
                </motion.div>

                {/* Technology stack */}
                <motion.div {...fadeUp(3)} className={cardClass}>
                    <h3 className={titleClass}>
                        <Code2 size={16} className="text-sky-600 dark:text-sky-400" />
                        {hero.stackTitle}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {stack.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Achievements */}
                <motion.div {...fadeUp(4)} className={`${cardClass} flex flex-col`}>
                    <h3 className={titleClass}>
                        <Award size={16} className="text-sky-600 dark:text-sky-400" />
                        {hero.achievementsTitle}
                    </h3>
                    <ul className="mt-5 space-y-3">
                        {achievements.map((item) => (
                            <li key={item.id}>
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                    {item.name}
                                </p>
                                {"issuer" in item && item.issuer && (
                                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                                        {item.issuer}
                                        {"dateEarned" in item &&
                                            item.dateEarned &&
                                            ` • ${item.dateEarned}`}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#experience"
                        className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-4 text-sm font-medium text-sky-700 transition-colors hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-400"
                    >
                        {experience.viewAll}
                        <ArrowRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
