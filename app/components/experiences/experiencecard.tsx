"use client";

import { useEffect, useState } from "react";
import { dictionaries } from "@/app/lib/getDictionary";
import ScreenshotCarousel from "./ScreenshotCarousel";
import Image from "next/image";

import {
    Award,
    Trophy,
    Calendar,
    MapPin,
    ExternalLink,
    X,
    ZoomIn,
} from "lucide-react";

type ExperienceProps = {
    dict: typeof dictionaries.en.experience;
    experience: typeof dictionaries.en.experience.list[number];
};

export default function ExperienceCard({
    dict,
    experience,
}: ExperienceProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const isCertification = ["Certification","Sertifikasi","資格","证书"] //en,id,ja,zh
    const showCertification = "type" in experience && isCertification.includes(experience.type);
    const certImage = "image" in experience ? experience.image : undefined;

    useEffect(() => {
        if (!lightboxOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setLightboxOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [lightboxOpen]);

    return (

        <div
            className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                dark:border-slate-800
                bg-white
                dark:bg-slate-900/60
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
            "
        >

            {/* ========================= */}
            {/* PROJECT / HACKATHON */}
            {/* ========================= */}

            {!showCertification && (

                <>

                    <ScreenshotCarousel
                        screenshots={experience.gallery ?? []}
                        emptyLabel={dict.labels.noScreenshots}
                        previousLabel={dict.labels.previousImage}
                        nextLabel={dict.labels.nextImage}
                    />

                    <div className="p-6 sm:p-8">

                        <h3 className="text-xl font-bold sm:text-2xl">
                            {experience.name}
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-2">

                            <span className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-sky-100
                                px-3
                                py-1
                                text-sm
                                font-medium
                                text-sky-800
                                dark:bg-sky-950/70
                                dark:text-sky-200
                            ">
                                <Trophy size={15}/>
                                {experience.type}
                            </span>

                            <span className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-slate-200
                                dark:bg-slate-800
                                px-3
                                py-1
                                text-sm
                                text-slate-700
                                dark:text-slate-200
                            ">
                                <Calendar size={15}/>
                                {experience.period}
                            </span>

                            <span className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-slate-200
                                dark:bg-slate-800
                                px-3
                                py-1
                                text-sm
                                text-slate-700
                                dark:text-slate-200
                            ">
                                <MapPin size={15}/>
                                {experience.location}
                            </span>

                        </div>

                        <p
                            className="
                                mt-5
                                leading-7
                                text-slate-600
                                dark:text-slate-300
                            "
                        >
                            {experience.shortDescription}
                        </p>

                        <div className="mt-6">

                            <h4 className="mb-3 font-semibold text-lg">
                                {dict.labels.highlights}
                            </h4>

                            <ul className="space-y-3">

                                {experience.highlights?.map(item => (

                                    <li
                                        key={item}
                                        className="flex gap-3"
                                    >

                                        <span className="text-green-500 mt-1">
                                            ✓
                                        </span>

                                        <span className="leading-6">
                                            {item}
                                        </span>

                                    </li>

                                ))}

                            </ul>

                        </div>

                    </div>

                </>

            )}

            {/* ========================= */}
            {/* CERTIFICATION */}
            {/* ========================= */}

            {showCertification && (

                <div className="p-6 sm:p-8">

                    <div className="flex flex-col sm:flex-row gap-6">

                        {/* Badge */}

                        <div
                            className="
                                shrink-0
                                flex
                                items-start
                                justify-center
                            "
                        >

                            {certImage && (

                                <button
                                    onClick={() => setLightboxOpen(true)}
                                    aria-label={`${experience.name} — enlarge badge`}
                                    title="Enlarge"
                                    className="
                                        group/badge
                                        relative
                                        cursor-pointer
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        p-3
                                        transition
                                        hover:border-sky-300
                                        dark:border-slate-800
                                        dark:bg-slate-950/60
                                        dark:hover:border-sky-800
                                    "
                                >
                                    <Image
                                        src={certImage}
                                        alt={experience.name}
                                        width={88}
                                        height={88}
                                        className="object-contain"
                                    />
                                    <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/70 text-white opacity-0 transition group-hover/badge:opacity-100">
                                        <ZoomIn size={14} />
                                    </span>
                                </button>

                            )}

                        </div>

                        {/* Content */}

                        <div className="flex-1">

                            <h3
                                className="
                                    text-xl
                                    font-bold
                                    sm:text-2xl
                                "
                            >
                                {experience.name}
                            </h3>

                            <div
                                className="
                                    mt-3
                                    flex
                                    flex-wrap
                                    gap-2
                                "
                            >

                                <span
                                    className="
                                        inline-flex
                                        items-center
                                        gap-2
                                        rounded-full
                                        bg-sky-100
                                        px-3
                                        py-1
                                        text-sm
                                        font-medium
                                        text-sky-800
                                        dark:bg-sky-950/70
                                        dark:text-sky-200
                                    "
                                >

                                    <Award size={15}/>

                                    {experience.type}

                                </span>

                                <span
                                    className="
                                        inline-flex
                                        items-center
                                        gap-2
                                        rounded-full
                                        bg-slate-200
                                        dark:bg-slate-800
                                        px-3
                                        py-1
                                        text-sm
                                        text-slate-700
                                        dark:text-slate-200
                                        whitespace-nowrap
                                    "
                                >

                                    <Calendar size={15}/>

                                    {experience.dateEarned}
                                    {" – "}
                                    {experience.validUntil ?? dict.present}

                                </span>

                            </div>

                            <p
                                className="
                                    mt-5
                                    leading-7
                                    text-slate-600
                                    dark:text-slate-300
                                "
                            >
                                {experience.description}
                            </p>

                            <a
                                href={experience.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    mt-4
                                    inline-flex
                                    min-h-[44px]
                                    items-center
                                    gap-2
                                    font-medium
                                    text-blue-600
                                    hover:text-blue-500
                                    transition-colors
                                    dark:text-sky-400
                                    dark:hover:text-sky-300
                                "
                            >

                                {dict.certLabels.viewCredential}

                                <ExternalLink size={17}/>

                            </a>

                        </div>

                    </div>

                </div>

            )}

            {/* Certificate lightbox */}
            {lightboxOpen && certImage && (
                <div
                    onClick={() => setLightboxOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={experience.name}
                    className="
                        fixed
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        bg-black/70
                        p-6
                    "
                >
                    <div
                        onClick={(event) => event.stopPropagation()}
                        className="relative max-h-[85vh] overflow-hidden rounded-3xl bg-white p-4 shadow-2xl dark:bg-slate-900"
                    >
                        <Image
                            src={certImage}
                            alt={experience.name}
                            width={640}
                            height={640}
                            className="max-h-[70vh] w-auto object-contain"
                        />
                        <button
                            onClick={() => setLightboxOpen(false)}
                            aria-label={dict.labels.close}
                            className="
                                absolute
                                right-3
                                top-3
                                flex
                                h-11
                                w-11
                                cursor-pointer
                                items-center
                                justify-center
                                rounded-full
                                bg-slate-900/70
                                text-white
                                transition
                                hover:bg-slate-900
                            "
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>
            )}

        </div>

    );

}
