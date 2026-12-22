"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ScreenshotCarouselProps = {
    screenshots: string[];
    emptyLabel: string;
    previousLabel: string;
    nextLabel: string;
};

const arrowClass =
    "absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-black/50 p-3 text-white transition hover:bg-black/70";

export default function ScreenshotCarousel({
    screenshots,
    emptyLabel,
    previousLabel,
    nextLabel,
}: ScreenshotCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const previousImage = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? screenshots.length - 1 : prev - 1
        );
    };
    const nextImage = () => {
        setCurrentIndex((prev) =>
            prev === screenshots.length - 1 ? 0 : prev + 1
        );
    };

    if (screenshots.length === 0) {
        return (
            <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-100 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {emptyLabel}
            </div>
        );
    }

    const showArrows = screenshots.length > 1;

    return (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            <Image
                fill
                src={screenshots[currentIndex]}
                alt={`${currentIndex + 1} / ${screenshots.length}`}
                className="object-contain"
            />
            {showArrows && (
                <>
                    <button
                        className={`${arrowClass} left-3 sm:left-4`}
                        onClick={previousImage}
                        aria-label={previousLabel}
                    >
                        <ChevronLeft size={22} />
                    </button>
                    <button
                        onClick={nextImage}
                        aria-label={nextLabel}
                        className={`${arrowClass} right-3 sm:right-4`}
                    >
                        <ChevronRight size={22} />
                    </button>
                </>
            )}
        </div>
    );
}
