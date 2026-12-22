import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { dictionaries } from "../lib/getDictionary";

type FooterProps = {
    dict: typeof dictionaries.en.footer;
};

export default function Footer({ dict }: FooterProps) {
    return (
        <footer
            className="
                mt-20
                border-t
                border-slate-200
                dark:border-slate-800
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    max-w-7xl
                    flex-col
                    items-center
                    gap-6
                    px-6
                    py-10
                "
            >
                {/* Name */}

                <div className="text-center">
                    <h3 className="text-xl font-semibold">{dict.tagline}</h3>

                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {dict.subtagline}
                    </p>
                </div>

                {/* Socials */}

                <div className="flex items-center gap-4 text-3xl">
                    <Link
                        href="https://github.com/Ed0304"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                        aria-label="GitHub"
                        className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            transition-all
                            duration-200
                            hover:-translate-y-1
                            hover:text-slate-500
                        "
                    >
                        <FaGithub />
                    </Link>

                    <Link
                        href="https://www.linkedin.com/in/edtaidy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="LinkedIn"
                        aria-label="LinkedIn"
                        className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            transition-all
                            duration-200
                            hover:-translate-y-1
                            hover:text-sky-600 dark:hover:text-sky-400
                        "
                    >
                        <FaLinkedin />
                    </Link>

                    <Link
                        href="mailto:edtaidy@gmail.com"
                        title="Email"
                        aria-label="Email"
                        className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            transition-all
                            duration-200
                            hover:-translate-y-1
                            hover:text-sky-600 dark:hover:text-sky-400
                        "
                    >
                        <FaEnvelope />
                    </Link>
                </div>

                {/* Copyright */}

                <p className="text-center text-sm text-slate-600 dark:text-slate-300">
                    © 2026 Edbert Taidy. {dict.rights}
                </p>
            </div>
        </footer>
    );
}
