"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useParams, usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { LanguageNames } from "../lib/locales";
import { dictionaries } from "../lib/getDictionary";

type HeaderProps = {
    dict: typeof dictionaries.en.header;
};

const LOCALES = Object.keys(LanguageNames) as (keyof typeof LanguageNames)[];

export default function Header({ dict }: HeaderProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();
    const params = useParams();
    const pathname = usePathname();
    const locale = params.locale as keyof typeof LanguageNames;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    );

    const switchLocale = (target: keyof typeof LanguageNames) => {
        if (pathname.match(/^\/(en|ja|id|zh)(\/|$)/)) {
            return pathname.replace(/^\/(en|ja|id|zh)/, `/${target}`);
        }
        return `/${target}`;
    };

    const navLinks = [
        { href: `/${locale}#home`, label: dict.home },
        { href: `/${locale}#about`, label: dict.about },
        { href: `/${locale}#projects`, label: dict.projects },
        { href: `/${locale}#education`, label: dict.education },
        { href: `/${locale}#experience`, label: dict.experience },
        { href: `/${locale}#contact`, label: dict.contact },
    ];

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    const themeIcon =
        !mounted || resolvedTheme !== "dark" ? (
            <Sun size={18} />
        ) : (
            <Moon size={18} />
        );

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
                    <span className="xl:hidden">ET</span>
                    <span className="hidden font-semibold text-slate-600 xl:inline dark:text-slate-300">
                        Edbert Taidy
                    </span>
                </Link>

                <div className="lg:hidden">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={
                            mobileMenuOpen ? dict.closeMenu : dict.openMenu
                        }
                        aria-expanded={mobileMenuOpen}
                        className="
                            rounded-lg
                            p-2.5
                            transition
                            hover:bg-slate-200
                            dark:hover:bg-slate-800
                        "
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Navigation */}

                <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition hover:text-sky-600 dark:hover:text-sky-400"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Side */}

                <div className="hidden items-center gap-4 lg:flex">
                    {/* Download CV */}

                    <a
                        href="/files/Edbert_Taidy_Resume.pdf"
                        download="Edbert_Taidy_Resume.pdf"
                        className="
                            rounded-full
                            border
                            border-slate-300
                            px-5
                            py-2
                            text-sm
                            font-medium
                            transition
                            hover:border-sky-400
                            hover:text-sky-700
                            dark:border-slate-700
                            dark:hover:border-sky-500
                            dark:hover:text-sky-300
                        "
                    >
                        {dict.download}
                    </a>

                    {/* Settings */}

                    <div
                        className="
                            relative
                            flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-slate-300
                            bg-white
                            px-2
                            py-1
                            shadow-sm
                            dark:border-slate-700
                            dark:bg-slate-900
                        "
                    >
                        {/* Language */}

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-expanded={isOpen}
                            aria-haspopup="listbox"
                            aria-label={dict.language}
                            className="
                                inline-flex
                                min-h-[44px]
                                items-center
                                rounded-full
                                px-3
                                py-2
                                text-sm
                                transition
                                hover:bg-slate-200
                                dark:hover:bg-slate-800
                            "
                        >
                            🌐 {LanguageNames[locale]}
                        </button>

                        {isOpen && (
                            <div
                                role="listbox"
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
                                    border-slate-200
                                    bg-white
                                    shadow-xl
                                    dark:border-slate-700
                                    dark:bg-slate-900
                                "
                            >
                                {LOCALES.map((code) => (
                                    <Link
                                        key={code}
                                        href={switchLocale(code)}
                                        onClick={() => setIsOpen(false)}
                                        className="px-5 py-3 hover:bg-slate-200 dark:hover:bg-slate-800"
                                    >
                                        {LanguageNames[code]}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Divider */}

                        <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />

                        {/* Theme */}

                        <button
                            onClick={toggleTheme}
                            aria-label={dict.toggleTheme}
                            title={dict.toggleTheme}
                            className="
                                flex
                                h-11
                                w-11
                                items-center
                                justify-center
                                rounded-full
                                transition
                                hover:bg-slate-200
                                dark:hover:bg-slate-800
                            "
                        >
                            <motion.div
                                animate={{
                                    rotate:
                                        mounted && resolvedTheme === "dark"
                                            ? 0
                                            : 180,
                                }}
                                transition={{
                                    duration: 0.35,
                                }}
                            >
                                {themeIcon}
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
                        border-slate-200
                        bg-white
                        px-6
                        py-5
                        dark:border-slate-800
                        dark:bg-slate-900
                    "
                >
                    {/* Navigation */}

                    <nav className="flex flex-col gap-1 text-sm font-medium">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-2.5 transition hover:text-sky-600 dark:hover:text-sky-400"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <hr className="my-6 border-slate-200 dark:border-slate-700" />

                    {/* Download */}

                    <a
                        href="/files/Edbert_Taidy_Resume.pdf"
                        download="Edbert_Taidy_Resume.pdf"
                        onClick={() => setMobileMenuOpen(false)}
                        className="
                            block
                            w-full
                            rounded-lg
                            border
                            border-slate-300
                            px-4
                            py-3
                            text-center
                            text-sm
                            font-medium
                            transition
                            hover:border-sky-400
                            dark:border-slate-700
                            dark:hover:border-sky-500
                        "
                    >
                        {dict.download}
                    </a>

                    <hr className="my-6 border-slate-200 dark:border-slate-700" />

                    <div>
                        <p className="mb-3 text-sm font-semibold">
                            🌐 {dict.language}
                        </p>

                        <div className="grid grid-cols-2 gap-2">
                            {LOCALES.map((code) => (
                                <Link
                                    key={code}
                                    href={switchLocale(code)}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="
                                        rounded-lg
                                        border
                                        border-slate-300
                                        px-3
                                        py-2.5
                                        text-center
                                        text-sm
                                        hover:border-sky-400
                                        dark:border-slate-700
                                        dark:hover:border-sky-500
                                    "
                                >
                                    {LanguageNames[code]}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <hr className="my-6 border-slate-200 dark:border-slate-700" />

                    {/* Theme */}

                    <button
                        onClick={toggleTheme}
                        aria-label={dict.toggleTheme}
                        className="
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-lg
                            border
                            border-slate-300
                            px-4
                            py-3
                            transition
                            hover:border-sky-400
                            dark:border-slate-700
                            dark:hover:border-sky-500
                        "
                    >
                        {themeIcon}

                        <span>
                            {mounted && resolvedTheme === "dark"
                                ? dict.darkMode
                                : dict.lightMode}
                        </span>
                    </button>
                </div>
            )}
        </header>
    );
}
