"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { dictionaries } from "../lib/getDictionary";

type HeroProps = {
    dict: typeof dictionaries.en.hero;
};

const MotionImage = motion(Image);

const socialLinkClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-400";

export default function Hero({ dict }: HeroProps) {
    return (
        <section
            id="home"
            className="
                flex
                scroll-mt-24
                items-center
                py-10
                sm:py-14
                lg:min-h-[90vh]
                lg:py-0
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    w-full
                    max-w-7xl
                    flex-col
                    items-center
                    gap-8
                    px-6
                    text-center

                    lg:flex-row
                    lg:justify-between
                    lg:gap-20
                    lg:px-8
                    lg:text-left
                "
            >
                {/* ================= Left Side ================= */}

                <div className="max-w-2xl">
                    <motion.p
                        className="
                            text-sm
                            font-semibold
                            text-sky-600
                            md:text-base
                            dark:text-sky-400
                        "
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {dict.greeting}
                    </motion.p>

                    <motion.h1
                        className="
                            mt-2
                            whitespace-pre-line
                            text-4xl
                            font-extrabold
                            tracking-tight

                            sm:text-5xl
                            md:text-6xl
                            lg:text-7xl
                        "
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        {dict.name}
                    </motion.h1>

                    <motion.h2
                        className="
                            mt-3
                            text-xl
                            font-semibold
                            leading-snug

                            sm:text-2xl
                            md:mt-5
                            md:text-3xl
                            lg:text-4xl
                        "
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        {dict.title}
                    </motion.h2>

                    <motion.p
                        className="
                            mt-3
                            text-[15px]
                            leading-7
                            text-slate-600
                            md:text-base
                            dark:text-slate-300
                        "
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                    >
                        {dict.description}
                    </motion.p>

                    <motion.div
                        className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.55 }}
                    >
                        {dict.interests.map((interest) => (
                            <span
                                key={interest}
                                className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[13px] font-medium text-sky-800 sm:px-3.5 sm:py-1.5 sm:text-sm dark:border-sky-900/60 dark:bg-sky-950/60 dark:text-sky-200"
                            >
                                {interest}
                            </span>
                        ))}
                    </motion.div>

                    <motion.div
                        className="
                            mt-6
                            flex
                            flex-wrap
                            items-center
                            justify-center
                            gap-3
                            lg:justify-start
                        "
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <a
                            href="#projects"
                            className="
                                inline-flex
                                min-h-[44px]
                                items-center
                                justify-center
                                rounded-full
                                bg-sky-600
                                px-6
                                py-3
                                text-sm
                                font-semibold
                                text-white
                                shadow-sm
                                transition
                                hover:bg-sky-500
                            "
                        >
                            {dict.viewWork}
                        </a>

                        <a
                            href="#about"
                            className="
                                inline-flex
                                min-h-[44px]
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-slate-300
                                px-6
                                py-3
                                text-sm
                                font-semibold
                                transition
                                hover:border-sky-400
                                hover:text-sky-700
                                dark:border-slate-700
                                dark:hover:border-sky-500
                                dark:hover:text-sky-300
                            "
                        >
                            {dict.learnMore}
                        </a>

                        <div className="flex items-center gap-3">
                            <Link
                                href="https://github.com/Ed0304"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                title="GitHub"
                                className={socialLinkClass}
                            >
                                <FaGithub size={18} />
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/edtaidy/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                title="LinkedIn"
                                className={socialLinkClass}
                            >
                                <FaLinkedin size={18} />
                            </Link>
                            <Link
                                href="mailto:edtaidy@gmail.com"
                                aria-label="Email"
                                title="Email"
                                className={socialLinkClass}
                            >
                                <FaEnvelope size={18} />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* ================= Right Side ================= */}

                <motion.div
                    className="
                    relative

                    h-[220px]
                    w-[176px]

                    overflow-hidden
                    rounded-[1.5rem]
                    shadow-xl
                    ring-1
                    ring-slate-200

                    sm:h-[300px]
                    sm:w-[240px]

                    lg:h-[520px]
                    lg:w-[400px]
                    lg:rounded-[2rem]

                    dark:ring-slate-800
                "
                    initial={{ opacity: 0, x: 60, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <MotionImage
                        src="/images/profile.jpg"
                        alt="Edbert"
                        fill
                        sizes="(max-width: 1024px) 240px, 400px"
                        className="object-cover object-top"
                    />

                    {/* Swipe Reveal */}
                    <motion.div
                        className="absolute inset-0 bg-slate-50 dark:bg-slate-950"
                        initial={{ x: 0 }}
                        animate={{ x: "100%" }}
                        transition={{
                            duration: 1,
                            delay: 1,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
