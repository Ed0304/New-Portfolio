import SectionHeading from "./section-heading";
import { dictionaries } from "../lib/getDictionary";

type SpecialtiesProps = {
    dict: typeof dictionaries.en.specialties;
    projects: typeof dictionaries.en.projects.list;
};

type GroupKey = "interfaces" | "services" | "aiData" | "platforms";

const GROUP_OF: Record<string, GroupKey> = {
    react: "interfaces",
    "next.js": "interfaces",
    "vue.js": "interfaces",
    "vue 3": "interfaces",
    "nuxt 4": "interfaces",
    angular: "interfaces",
    typescript: "interfaces",
    javascript: "interfaces",
    "tailwind css": "interfaces",
    html: "interfaces",
    css: "interfaces",
    "three.js": "interfaces",
    flutter: "interfaces",
    dart: "interfaces",
    echarts: "interfaces",
    pyside6: "interfaces",
    "node.js": "services",
    "express.js": "services",
    nestjs: "services",
    fastapi: "services",
    flask: "services",
    "spring boot": "services",
    java: "services",
    django: "services",
    python: "services",
    pydantic: "services",
    jwt: "services",
    prisma: "services",
    php: "services",
    pytorch: "aiData",
    resnet18: "aiData",
    "hugging face transformers": "aiData",
    "zero-shot classification": "aiData",
    "firebase ai logic": "aiData",
    "muse spark 1.3": "aiData",
    sadtalker: "aiData",
    paddleocr: "aiData",
    postgresql: "aiData",
    pgvector: "aiData",
    mongodb: "aiData",
    firestore: "aiData",
    sql: "aiData",
    firebase: "platforms",
    vercel: "platforms",
    railway: "platforms",
    render: "platforms",
    "mongodb atlas": "platforms",
    "meta model api": "platforms",
    "telegram bot api": "platforms",
    "google cloud": "platforms",
    "aws ec2": "platforms",
    "aws s3": "platforms",
    cloudfront: "platforms",
    "sogni sdk": "platforms",
};

const GROUP_ORDER: GroupKey[] = ["interfaces", "services", "aiData", "platforms"];

export default function Specialties({ dict, projects }: SpecialtiesProps) {
    const seen = new Set<string>();
    const groups: Record<GroupKey, string[]> = {
        interfaces: [],
        services: [],
        aiData: [],
        platforms: [],
    };
    const more: string[] = [];

    for (const project of projects) {
        for (const tech of [...project.technologies, ...project.services]) {
            const key = tech.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            const group = GROUP_OF[key];
            if (group) groups[group].push(tech);
            else more.push(tech);
        }
    }

    for (const group of GROUP_ORDER) groups[group].sort();
    more.sort();

    return (
        <section id="specialties" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
                <SectionHeading
                    index="04"
                    title={dict.title}
                    lede={dict.lede}
                    meta={String(seen.size).padStart(2, "0")}
                />

                <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                    {GROUP_ORDER.map((group) => (
                        <div key={group}>
                            <h3 className="border-t-2 border-ink pt-3 font-mono text-xs uppercase tracking-widest">
                                {dict.groups[group]}
                            </h3>
                            <p className="mt-4 text-[15px] font-medium leading-8">
                                {groups[group].join(" · ")}
                            </p>
                        </div>
                    ))}
                </div>

                {more.length > 0 && (
                    <div className="mt-10">
                        <h3 className="border-t border-line pt-3 font-mono text-xs uppercase tracking-widest text-muted">
                            {dict.moreTools}
                        </h3>
                        <p className="mt-4 text-[15px] leading-8 text-muted">
                            {more.join(" · ")}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
