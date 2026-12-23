"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useParams, usePathname } from "next/navigation";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";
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
        { href: `/${locale}#projects`, label: dict.projects },
        { href: `/${locale}#about`, label: dict.about },
        { href: `/${locale}#journey`, label: dict.journey },
        { href: `/${locale}#specialties`, label: dict.stack },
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
        <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
            <div className="h-1 bg-accent" aria-hidden="true" />
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:h-[72px]">
                {/* Wordmark */}
                <Link
                    href={`/${locale}`}
                    className="font-display text-xl font-semibold tracking-tight"
                >
                    Edbert&nbsp;Taidy
                    <span className="text-accent">.</span>
                </Link>

                {/* Mobile toggle */}
                <div className="lg:hidden">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={
                            mobileMenuOpen ? dict.closeMenu : dict.openMenu
                        }
                        aria-expanded={mobileMenuOpen}
                        className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink"
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition-colors hover:text-accent-ink"
                        >
                            <span className="mr-1.5 font-mono text-[11px] text-accent-ink">
                                0{i + 1}
                            </span>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right side */}
                <div className="hidden items-center gap-3 lg:flex">
                    <a
                        href="/files/Edbert_Taidy_Resume.pdf"
                        download="Edbert_Taidy_Resume.pdf"
                        className="text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-ink"
                    >
                        {dict.download}
                    </a>

                    <span
                        className="h-5 w-px bg-line"
                        aria-hidden="true"
                    />

                    <div className="relative">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-expanded={isOpen}
                            aria-haspopup="listbox"
                            aria-label={dict.language}
                            className="inline-flex min-h-[44px] items-center gap-1.5 border border-line px-3 text-sm transition hover:border-ink"
                        >
                            <span className="font-mono text-xs font-medium uppercase">
                                {locale}
                            </span>
                            <ChevronDown size={15} />
                        </button>

                        {isOpen && (
                            <div
                                role="listbox"
                                className="absolute right-0 top-full mt-2 w-48 border border-line bg-paper shadow-[4px_4px_0_0_var(--color-ink)]"
                            >
                                {LOCALES.map((code) => (
                                    <Link
                                        key={code}
                                        href={switchLocale(code)}
                                        onClick={() => setIsOpen(false)}
                                        className="block px-4 py-3 text-sm transition-colors hover:bg-paper-deep"
                                    >
                                        <span className="mr-2 font-mono text-[11px] uppercase text-muted">
                                            {code}
                                        </span>
                                        {LanguageNames[code]}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={toggleTheme}
                        aria-label={dict.toggleTheme}
                        title={dict.toggleTheme}
                        className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink"
                    >
                        <motion.div
                            animate={{
                                rotate:
                                    mounted && resolvedTheme === "dark"
                                        ? 0
                                        : 180,
                            }}
                            transition={{ duration: 0.35 }}
                        >
                            {themeIcon}
                        </motion.div>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="border-t border-line bg-paper px-6 py-6 lg:hidden">
                    <nav className="flex flex-col">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-baseline gap-3 border-b border-line py-3.5 font-display text-2xl font-medium transition-colors last:border-b-0 hover:text-accent-ink"
                            >
                                <span className="font-mono text-xs text-accent-ink">
                                    0{i + 1}
                                </span>
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <a
                        href="/files/Edbert_Taidy_Resume.pdf"
                        download="Edbert_Taidy_Resume.pdf"
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-6 block border border-ink px-4 py-3.5 text-center text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
                    >
                        {dict.download}
                    </a>

                    <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-widest text-muted">
                        {dict.language}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {LOCALES.map((code) => (
                            <Link
                                key={code}
                                href={switchLocale(code)}
                                onClick={() => setMobileMenuOpen(false)}
                                className="border border-line px-3 py-3 text-center text-sm transition hover:border-ink"
                            >
                                {LanguageNames[code]}
                            </Link>
                        ))}
                    </div>

                    <button
                        onClick={toggleTheme}
                        aria-label={dict.toggleTheme}
                        className="mt-6 flex w-full items-center justify-center gap-2 border border-line px-4 py-3.5 text-sm font-medium transition hover:border-ink"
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
