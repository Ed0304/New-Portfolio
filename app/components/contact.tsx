"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { dictionaries } from "../lib/getDictionary";
import SectionHeading from "./section-heading";

type ContactProps = {
    dict: typeof dictionaries.en.contact;
    resumeLabel: string;
};

const EMAIL = "edtaidy@gmail.com";

const inputClass =
    "w-full border-b border-line bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent";

export default function ContactForm({ dict, resumeLabel }: ContactProps) {
    const [result, setResult] = useState("");

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setResult(dict.sending);

        const form = event.currentTarget;
        const formData = new FormData(form);

        formData.append(
            "access_key",
            process.env.NEXT_PUBLIC_WEB3FORMS_KEY!
        );

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            setResult(dict.success);
            form.reset();
        } else {
            setResult(dict.error);
        }
    };

    return (
        <section id="contact" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                <SectionHeading index="05" title={dict.title} />

                <p className="mt-8 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                    {dict.greeting}
                </p>

                <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Direct channels */}
                    <div className="lg:col-span-5">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                            {dict.directLabel}
                        </p>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="mt-3 block break-all font-display text-3xl font-semibold tracking-tight decoration-accent decoration-[3px] underline-offset-8 transition-colors hover:text-accent-ink sm:text-4xl"
                        >
                            {EMAIL}
                        </a>

                        <ul className="mt-10 border-t border-line">
                            <li className="border-b border-line">
                                <Link
                                    href="https://github.com/Ed0304"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex min-h-[56px] items-center justify-between gap-4 py-3 text-[15px] font-medium"
                                >
                                    <span className="inline-flex items-center gap-3">
                                        <FaGithub size={17} />
                                        GitHub
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        className="text-muted transition-all group-hover:translate-x-0.5 group-hover:text-accent-ink"
                                    />
                                </Link>
                            </li>
                            <li className="border-b border-line">
                                <Link
                                    href="https://www.linkedin.com/in/edtaidy/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex min-h-[56px] items-center justify-between gap-4 py-3 text-[15px] font-medium"
                                >
                                    <span className="inline-flex items-center gap-3">
                                        <FaLinkedin size={17} />
                                        LinkedIn
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        className="text-muted transition-all group-hover:translate-x-0.5 group-hover:text-accent-ink"
                                    />
                                </Link>
                            </li>
                            <li className="border-b border-line">
                                <a
                                    href="/files/Edbert_Taidy_Resume.pdf"
                                    download="Edbert_Taidy_Resume.pdf"
                                    className="group flex min-h-[56px] items-center justify-between gap-4 py-3 text-[15px] font-medium"
                                >
                                    <span>{resumeLabel}</span>
                                    <ArrowUpRight
                                        size={17}
                                        className="text-muted transition-all group-hover:translate-x-0.5 group-hover:text-accent-ink"
                                    />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={onSubmit}
                        className="lg:col-span-6 lg:col-start-7"
                    >
                        <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-1 block text-sm font-semibold"
                                >
                                    {dict.name}
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder={dict.nameplaceholder}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-1 block text-sm font-semibold"
                                >
                                    {dict.email}
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder={dict.emailplaceholder}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="mt-7">
                            <label
                                htmlFor="subject"
                                className="mb-1 block text-sm font-semibold"
                            >
                                {dict.subject}
                            </label>
                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                required
                                placeholder={dict.subjectplaceholder}
                                className={inputClass}
                            />
                        </div>

                        <div className="mt-7">
                            <label
                                htmlFor="message"
                                className="mb-1 block text-sm font-semibold"
                            >
                                {dict.message}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                required
                                placeholder={dict.messageplaceholder}
                                className={`${inputClass} resize-y leading-6`}
                            />
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <button
                                type="submit"
                                className="min-h-[48px] bg-ink px-8 text-sm font-semibold text-paper transition-colors hover:bg-accent-ink"
                            >
                                {dict.send}
                            </button>
                            <span
                                aria-live="polite"
                                className="text-sm text-muted"
                            >
                                {result}
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
