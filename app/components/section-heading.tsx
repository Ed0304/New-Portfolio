type SectionHeadingProps = {
    index: string;
    title: string;
    lede?: string;
    meta?: string;
};

export default function SectionHeading({
    index,
    title,
    lede,
    meta,
}: SectionHeadingProps) {
    return (
        <div>
            <div className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
                <span className="font-mono text-sm font-medium text-accent-ink">
                    {index}
                </span>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                    {title}
                </h2>
                {meta && (
                    <span className="ml-auto hidden shrink-0 font-mono text-xs text-muted sm:block">
                        {meta}
                    </span>
                )}
            </div>
            {lede && (
                <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">
                    {lede}
                </p>
            )}
        </div>
    );
}
