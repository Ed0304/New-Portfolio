"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { dictionaries } from "../lib/getDictionary";

type HeroProps = {
    dict: typeof dictionaries.en.hero;
};

const elsewhere = [
    { href: "https://github.com/Ed0304", label: "GitHub", Icon: FaGithub },
    {
        href: "https://www.linkedin.com/in/edtaidy/",
        label: "LinkedIn",
        Icon: FaLinkedin,
    },
    { href: "mailto:edtaidy@gmail.com", label: "Email", Icon: FaEnvelope },
];

export default function Hero({ dict }: HeroProps) {
    return (
        <section id="home" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
                {/* Folio line */}
                <motion.div
                    className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-xs text-muted"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <span>{dict.greeting}</span>
                    <span className="hidden sm:block">{dict.folio}</span>
                </motion.div>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
                    {/* Typographic block */}
                    <div className="lg:col-span-8">
                        <motion.h1
                            className="mt-8 font-display text-[17vw] font-semibold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:mt-12 lg:text-8xl"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            {dict.name.replace("\n", " ")}
                            <span className="text-accent">.</span>
                        </motion.h1>

                        <motion.p
                            className="mt-6 max-w-xl font-display text-2xl font-medium leading-snug sm:text-3xl"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {dict.title}
                        </motion.p>

                        <motion.p
                            className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {dict.description}
                        </motion.p>

                        <motion.div
                            className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <a
                                href="#projects"
                                className="inline-flex min-h-[48px] items-center gap-2 bg-ink px-7 text-sm font-semibold text-paper transition-colors hover:bg-accent-ink"
                            >
                                {dict.viewWork}
                                <ArrowDown size={16} />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex min-h-[48px] items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-ink"
                            >
                                {dict.getInTouch}
                                <ArrowUpRight size={16} />
                            </a>
                        </motion.div>

                        <motion.div
                            className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-line pt-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            <span className="font-mono text-xs uppercase tracking-widest text-muted">
                                {dict.interestsTitle}
                            </span>
                            <span className="text-sm font-medium">
                                {dict.interests.join(" · ")}
                            </span>
                        </motion.div>
                    </div>

                    {/* Supporting portrait */}
                    <motion.div
                        className="lg:col-span-3 lg:col-start-10"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.45 }}
                    >
                        <figure className="max-w-[240px] lg:mt-24 lg:max-w-none">
                            <div className="print-frame relative aspect-[3/4] overflow-hidden">
                                <Image
                                    src="/images/profile.jpg"
                                    alt="Edbert"
                                    fill
                                    sizes="(max-width: 1024px) 240px, 280px"
                                    className="object-cover object-top"
                                />
                            </div>
                            <figcaption className="mt-3 flex items-baseline justify-between gap-2 font-mono text-[11px] text-muted">
                                <span>Fig. 01</span>
                                <span className="truncate">
                                    {dict.name.replace("\n", " ")}
                                </span>
                            </figcaption>
                        </figure>

                        <div className="mt-8">
                            <p className="font-mono text-xs uppercase tracking-widest text-muted">
                                {dict.elsewhere}
                            </p>
                            <ul className="mt-3 space-y-1">
                                {elsewhere.map(({ href, label, Icon }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            target={
                                                href.startsWith("mailto:")
                                                    ? undefined
                                                    : "_blank"
                                            }
                                            rel={
                                                href.startsWith("mailto:")
                                                    ? undefined
                                                    : "noopener noreferrer"
                                            }
                                            className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-medium transition-colors hover:text-accent-ink"
                                        >
                                            <Icon
                                                size={15}
                                                className="text-muted transition-colors group-hover:text-accent-ink"
                                            />
                                            {label}
                                            <ArrowUpRight
                                                size={14}
                                                className="opacity-0 transition-opacity group-hover:opacity-100"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
