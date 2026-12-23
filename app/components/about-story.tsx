import SectionHeading from "./section-heading";
import { dictionaries } from "../lib/getDictionary";

type AboutStoryProps = {
    hero: typeof dictionaries.en.hero;
    education: typeof dictionaries.en.education;
};

export default function AboutStory({ hero, education }: AboutStoryProps) {
    const degree = education.education[0];

    return (
        <section id="about" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                <SectionHeading index="02" title={hero.aboutTitle} />

                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
                    <p className="font-display text-3xl font-medium leading-tight text-balance sm:text-4xl lg:col-span-7 lg:text-[2.75rem] lg:leading-[1.15]">
                        {hero.title} — {hero.description}
                    </p>

                    <div className="lg:col-span-4 lg:col-start-9">
                        <dl>
                            <div className="border-t border-line py-4">
                                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                                    {hero.interestsTitle}
                                </dt>
                                <dd className="mt-2 text-[15px] font-medium leading-6">
                                    {hero.interests.join(" · ")}
                                </dd>
                            </div>
                            <div className="border-t border-line py-4">
                                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                                    {education.title}
                                </dt>
                                <dd className="mt-2 text-[15px] font-medium leading-6">
                                    {degree.degree}
                                </dd>
                                <dd className="mt-1 font-mono text-xs text-muted">
                                    {degree.name} · {degree.period}
                                </dd>
                            </div>
                            {"award" in degree && degree.award && (
                                <div className="border-t border-b border-line py-4">
                                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                                        {education.award}
                                    </dt>
                                    <dd className="mt-2 text-[15px] font-medium leading-6 text-accent-ink">
                                        {degree.award}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
