"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { dictionaries } from "../lib/getDictionary";

type EducationProps = {
    dict: typeof dictionaries.en.education;
};

export default function Education({ dict }: EducationProps) {
    const [expanded, setExpanded] = useState<string | null>(null);

    return (
        <section
            id="education"
            className="
                mx-auto
                max-w-6xl
                scroll-mt-24
                px-6
                py-16
                sm:py-24
            "
        >
            {/* Title */}

            <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                    duration: 0.6,
                    ease: "easeOut",
                }}
                className="
                    mb-8
                    text-3xl
                    font-bold
                    tracking-tight
                    sm:text-4xl
                "
            >
                {dict.title}
            </motion.h2>

            <div className="relative space-y-5 border-l border-slate-200 pl-6 dark:border-slate-800 sm:pl-10">
            {dict.education.map((education, index) => (
                <motion.div
                    key={education.id}
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.25,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 110,
                        damping: 18,
                        delay: index * 0.15,
                    }}
                    whileHover={{
                        y: -6,
                    }}
                    className="
                        relative
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                        p-5
                        shadow-sm
                        sm:p-6
                        transition-colors
                        duration-300
                        hover:border-sky-300
                        dark:border-slate-800
                        dark:bg-slate-900/60
                        dark:hover:border-sky-800
                    "
                >
                    <span className="absolute -left-8 top-8 h-3.5 w-3.5 rounded-full border-2 border-sky-500 bg-slate-50 sm:-left-12 dark:bg-slate-950" />

                    {/* Header */}

                    <div className="flex items-start justify-between gap-4">

                        {/* Left */}

                        <div>
                            <h3 className="text-xl font-bold sm:text-2xl">
                                {education.name}
                            </h3>

                            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                {education.location}
                            </p>
                        </div>

                        {/* Right */}

                        <div
                            className="
                                flex
                                flex-col
                                items-end
                                gap-3
                            "
                        >
                            <p className="text-right text-sm text-slate-600 dark:text-slate-400">
                                {education.period}
                            </p>

                            <motion.div
                                className="shrink-0"
                                whileHover={{
                                    scale: 1.08,
                                    rotate: 2,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 250,
                                    damping: 15,
                                }}
                            >
                                <Image
                                    src={education.logo}
                                    alt={`${education.name} logo`}
                                    width={56}
                                    height={56}
                                    className="
                                        rounded-lg
                                        object-contain
                                    "
                                />
                            </motion.div>
                        </div>
                    </div>

                    {/* Degree */}

                    <p
                        className="
                            mt-3
                            text-base
                            font-medium
                            text-zinc-900
                            sm:text-lg
                            dark:text-zinc-100
                        "
                    >
                        {education.degree}
                    </p>

                    {/* Expand Button */}

                    {(education.major || education.award) && (
                        <motion.button
                            whileTap={{
                                scale: 0.97,
                            }}
                            onClick={() =>
                                setExpanded(
                                    expanded === education.id
                                        ? null
                                        : education.id
                                )
                            }
                            aria-expanded={expanded === education.id}
                            className="
                                mt-3
                                flex
                                min-h-[44px]
                                cursor-pointer
                                items-center
                                gap-2
                                text-sky-600
                                transition-colors
                                hover:text-sky-500
                                dark:text-sky-400
                                dark:hover:text-sky-300
                            "
                        >
                            {expanded === education.id
                                ? dict.hideDetails
                                : dict.viewDetails}

                            <motion.span
                                animate={{
                                    rotate:
                                        expanded === education.id
                                            ? 180
                                            : 0,
                                    scale:
                                        expanded === education.id
                                            ? 1.1
                                            : 1,
                                }}
                                transition={{
                                    duration: 0.25,
                                }}
                            >
                                ▼
                            </motion.span>
                        </motion.button>
                    )}

                    {/* Expand */}

                    <AnimatePresence initial={false}>
                        {expanded === education.id && (
                            <motion.div
                                initial={{
                                    height: 0,
                                    opacity: 0,
                                }}
                                animate={{
                                    height: "auto",
                                    opacity: 1,
                                }}
                                exit={{
                                    height: 0,
                                    opacity: 0,
                                }}
                                transition={{
                                    duration: 0.35,
                                }}
                                className="
                                    overflow-hidden
                                    mt-3
                                    border-t
                                    border-slate-200
                                    dark:border-slate-800
                                    pt-4
                                    space-y-4
                                "
                            >
                                {education.major && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            y: 12,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        transition={{
                                            delay: 0.05,
                                        }}
                                    >
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            {dict.major}
                                        </p>

                                        <p className="mt-1">
                                            {education.major}
                                        </p>
                                    </motion.div>
                                )}

                                {education.award && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            y: 12,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        transition={{
                                            delay: 0.15,
                                        }}
                                    >
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            {dict.award}
                                        </p>

                                        <p className="mt-1">
                                            🏅 {education.award}
                                        </p>
                                    </motion.div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
            </div>
        </section>
    );
}
