import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { dictionaries } from "../lib/getDictionary";

type FooterProps = {
    dict: typeof dictionaries.en.footer;
    nav: typeof dictionaries.en.header;
    locale: string;
};

export default function Footer({ dict, nav, locale }: FooterProps) {
    const links = [
        { href: `/${locale}#projects`, label: nav.projects },
        { href: `/${locale}#about`, label: nav.about },
        { href: `/${locale}#journey`, label: nav.journey },
        { href: `/${locale}#specialties`, label: nav.stack },
        { href: `/${locale}#contact`, label: nav.contact },
    ];

    return (
        <footer className="mt-8">
            <div className="mx-auto max-w-6xl px-6 pb-10">
                <div className="border-t-2 border-ink pt-8">
                    <p className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                        {dict.tagline}
                    </p>
                    <p className="mt-2 max-w-xl text-[15px] leading-7 text-muted">
                        {dict.subtagline}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="transition-colors hover:text-accent-ink"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex items-center gap-2">
                            <Link
                                href="https://github.com/Ed0304"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="GitHub"
                                aria-label="GitHub"
                                className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink hover:text-accent-ink"
                            >
                                <FaGithub size={17} />
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/edtaidy/"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="LinkedIn"
                                aria-label="LinkedIn"
                                className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink hover:text-accent-ink"
                            >
                                <FaLinkedin size={17} />
                            </Link>
                            <Link
                                href="mailto:edtaidy@gmail.com"
                                title="Email"
                                aria-label="Email"
                                className="flex h-11 w-11 items-center justify-center border border-line transition hover:border-ink hover:text-accent-ink"
                            >
                                <FaEnvelope size={16} />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 font-mono text-xs text-muted">
                        <p>
                            © 2026 Edbert Taidy. {dict.rights}
                        </p>
                        <p className="hidden sm:block">{dict.colophon}</p>
                        <a
                            href="#home"
                            className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-ink transition-colors hover:text-accent-ink"
                        >
                            {dict.top}
                            <ArrowUp size={15} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
