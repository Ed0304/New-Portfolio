"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useParams } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { LanguageNames } from "../lib/locales";
import { dictionaries } from "../lib/getDictionary";

type HeaderProps = {
    dict: typeof dictionaries.en.header;
};



export default function Header({ dict }: HeaderProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();
    const params = useParams();
    const locale = params.locale as keyof typeof LanguageNames;
    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    );
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleDownload = () =>{
        const link = document.createElement("a");
        link.href = "/files/Edbert_Taidy_Resume.pdf";
        link.download = "Edbert_Taidy_Resume.pdf";
        link.click();
    };

    if (!mounted) {
        return null;
    }
    return (
        <header
            className="
                sticky
                top-0
                z-50
                border-b
                border-slate-200
                bg-slate-50/80
                backdrop-blur-md
                dark:border-slate-800
                dark:bg-slate-950/80
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    h-16
                    lg:h-20
                    max-w-7xl
                    items-center
                    justify-between
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >
                {/* Logo */}

                <Link
                    href={`/${locale}`}
                    className="
                        flex
                        items-center
                        gap-2.5
                        text-xl
                        font-bold
                        tracking-tight
                    "
                >
                    <span className="text-sky-600 dark:text-sky-400">◈</span>
                    ET
                    <span className="hidden font-semibold text-slate-500 xl:inline dark:text-slate-400">
                        Edbert Taidy
                    </span>
                </Link>

                <div className="lg:hidden">

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="
                        rounded-lg
                        p-2
                        transition
                        hover:bg-zinc-300
                        dark:hover:bg-zinc-800
                    "
                >
                    {mobileMenuOpen ? (
                        <X size={24}/>
                    ) : (
                        <Menu size={24}/>
                    )}
                </button>

            </div>

                {/* Navigation */}

                <nav    
                        className="
                        hidden
                        lg:flex
                        items-center
                        gap-8
                        text-sm
                        font-medium
                    
                    "
                >
                    <a href="#home" className="transition hover:text-sky-600 dark:hover:text-sky-400">
                        {dict.home}
                    </a>

                    <a href="#education" className="transition hover:text-sky-600 dark:hover:text-sky-400">
                       {dict.education}
                    </a>

                    <a href="#projects" className="transition hover:text-sky-600 dark:hover:text-sky-400">
                        {dict.projects}
                    </a>

                    <a href="#experience" className="transition hover:text-sky-600 dark:hover:text-sky-400">
                        {dict.experience}
                    </a>

                    <a href="#contact" className="transition hover:text-sky-600 dark:hover:text-sky-400">
                        {dict.contact}
                    </a>
                </nav>

                {/* Right Side */}

                <div className="
                        hidden
                        lg:flex
                        items-center
                        gap-4
                    ">

                    {/* Download CV */}

                    <button
                        className="
                            rounded-full
                            border
                            border-zinc-300
                            px-5
                            py-2
                            text-sm
                            font-medium
                            transition
                            hover:bg-zinc-300
                            dark:border-zinc-700
                            dark:hover:bg-zinc-800
                        "
                        onClick={handleDownload}
                    >
                        {dict.download}
                    </button>

                    {/* Settings */}

                    <div
                        className="
                            relative
                            flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-zinc-300
                            bg-white
                            px-2
                            py-1
                            shadow-sm
                            dark:border-zinc-700
                            dark:bg-zinc-900
                        "
                    >
                        {/* Language */}

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="
                                rounded-full
                                px-3
                                py-2
                                text-sm
                                transition
                                hover:bg-zinc-300
                                dark:hover:bg-zinc-800
                            "
                        >
                            🌐 {LanguageNames[locale]}
                        </button>

                        {isOpen && (
                            <div
                                className="
                                    absolute
                                    right-0
                                    top-full
                                    mt-3
                                    flex
                                    w-52
                                    flex-col
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-zinc-200
                                    bg-white
                                    shadow-xl
                                    dark:border-zinc-700
                                    dark:bg-zinc-900
                                "
                            >
                                <Link
                                    href="/en"
                                    className="px-5 py-3 hover:bg-zinc-300 dark:hover:bg-zinc-800"
                                >
                                    English
                                </Link>

                                <Link
                                    href="/ja"
                                    className="px-5 py-3 hover:bg-zinc-300 dark:hover:bg-zinc-800"
                                >
                                    日本語
                                </Link>

                                <Link
                                    href="/id"
                                    className="px-5 py-3 hover:bg-zinc-300 dark:hover:bg-zinc-800"
                                >
                                    Bahasa Indonesia
                                </Link>

                                <Link
                                    href="/zh"
                                    className="px-5 py-3 hover:bg-zinc-300 dark:hover:bg-zinc-800"
                                >
                                    简体中文
                                </Link>
                            </div>
                        )}

                        {/* Divider */}

                        <div className="h-6 w-px bg-zinc-300 dark:bg-zinc-700" />

                        {/* Theme */}

                        <button
                            onClick={() =>
                                setTheme(resolvedTheme === "dark" ? "light" : "dark")
                            }
                            className="
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-full
                                transition
                                hover:bg-zinc-300
                                dark:hover:bg-zinc-800
                            "
                        >
                            <motion.div
                                animate={{
                                    rotate: resolvedTheme === "dark" ? 0 : 180,
                                    scale: resolvedTheme === "dark" ? 1 : 1.1,
                                }}
                                transition={{
                                    duration: 0.35,
                                }}
                            >
                                {resolvedTheme === "dark" ? (
                                    <Moon size={18} />
                                ) : (
                                    <Sun size={18} />
                                )}
                            </motion.div>
                        </button>
                    </div>
                                </div>
            </div>

            {/* ================= Mobile Menu ================= */}

            {mobileMenuOpen && (
                <div
                    className="
                        lg:hidden
                        border-t
                        border-zinc-200
                        bg-white
                        px-6
                        py-5
                        dark:border-zinc-800
                        dark:bg-zinc-900
                    "
                >
                    {/* Navigation */}

                    <nav className="flex flex-col gap-4 text-sm font-medium">

                        <a
                            href="#home"
                            onClick={() => setMobileMenuOpen(false)}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {dict.home}
                        </a>

                        <a
                            href="#education"
                            onClick={() => setMobileMenuOpen(false)}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {dict.education}
                        </a>

                        <a
                            href="#projects"
                            onClick={() => setMobileMenuOpen(false)}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {dict.projects}
                        </a>

                        <a
                            href="#experience"
                            onClick={() => setMobileMenuOpen(false)}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {dict.experience}
                        </a>

                        <a
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {dict.contact}
                        </a>

                    </nav>

                    <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

                    {/* Download */}

                    <button
                        className="
                            w-full
                            rounded-lg
                            border
                            border-zinc-300
                            px-4
                            py-3
                            text-sm
                            font-medium
                            transition
                            hover:bg-zinc-300
                            dark:border-zinc-700
                            dark:hover:bg-zinc-800
                        "
                        onClick={handleDownload}
                    >
                        {dict.download}
                    </button>

                    <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

                    <div>

                        <p className="mb-3 text-sm font-semibold">
                            🌐 Language
                        </p>

                        <div className="grid grid-cols-2 gap-2">

                            <Link
                                href="/en"
                                onClick={() => setMobileMenuOpen(false)}
                                className="
                                    rounded-lg
                                    border
                                    border-zinc-300
                                    px-3
                                    py-2
                                    text-center
                                    text-sm
                                    hover:bg-zinc-300
                                    dark:border-zinc-700
                                    dark:hover:bg-zinc-800
                                "
                            >
                                English
                            </Link>

                            <Link
                                href="/ja"
                                onClick={() => setMobileMenuOpen(false)}
                                className="
                                    rounded-lg
                                    border
                                    border-zinc-300
                                    px-3
                                    py-2
                                    text-center
                                    text-sm
                                    hover:bg-zinc-300
                                    dark:border-zinc-700
                                    dark:hover:bg-zinc-800
                                "
                            >
                                日本語
                            </Link>

                            <Link
                                href="/id"
                                onClick={() => setMobileMenuOpen(false)}
                                className="
                                    rounded-lg
                                    border
                                    border-zinc-300
                                    px-3
                                    py-2
                                    text-center
                                    text-sm
                                    hover:bg-zinc-300
                                    dark:border-zinc-700
                                    dark:hover:bg-zinc-800
                                "
                            >
                                Bahasa
                            </Link>

                            <Link
                                href="/zh"
                                onClick={() => setMobileMenuOpen(false)}
                                className="
                                    rounded-lg
                                    border
                                    border-zinc-300
                                    px-3
                                    py-2
                                    text-center
                                    text-sm
                                    hover:bg-zinc-300
                                    dark:border-zinc-700
                                    dark:hover:bg-zinc-800
                                "
                            >
                                中文
                            </Link>

                        </div>

                    </div>



                    <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

                    {/* Theme */}

                    <button
                        onClick={() =>
                            setTheme(
                                resolvedTheme === "dark"
                                    ? "light"
                                    : "dark"
                            )
                        }
                        className="
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-lg
                            border
                            border-zinc-300
                            px-4
                            py-3
                            transition
                            hover:bg-zinc-300
                            dark:border-zinc-700
                            dark:hover:bg-zinc-800
                        "
                    >
                        {resolvedTheme === "dark" ? (
                            <Moon size={18} />
                        ) : (
                            <Sun size={18} />
                        )}

                        <span>
                            {resolvedTheme === "dark"
                                ? "Dark Mode"
                                : "Light Mode"}
                        </span>

                    </button>

                </div>
            )}

        </header>
    );
}