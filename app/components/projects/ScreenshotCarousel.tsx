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
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-line bg-paper text-ink transition hover:bg-ink hover:text-paper";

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
            <div className="flex aspect-video w-full items-center justify-center border border-line bg-paper-deep text-sm text-muted">
                {emptyLabel}
            </div>
        );
    }

    const showArrows = screenshots.length > 1;

    return (
        <figure>
            <div className="relative aspect-video w-full overflow-hidden border border-line bg-paper-deep">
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
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={nextImage}
                            aria-label={nextLabel}
                            className={`${arrowClass} right-3 sm:right-4`}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </>
                )}
            </div>
            {showArrows && (
                <figcaption className="mt-2 text-right font-mono text-[11px] text-muted">
                    {currentIndex + 1} / {screenshots.length}
                </figcaption>
            )}
        </figure>
    );
}
