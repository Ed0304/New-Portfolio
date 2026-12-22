import Header from "../components/header";
import Footer from "../components/footer";
import Hero from "../components/hero";
import BentoIntro from "../components/bento-intro";
import Education from "../components/education";
import Projects from "../components/project";
import Experience from "../components/experience";
import Contact from "../components/contact";
import { getDictionary, dictionaries } from "../lib/getDictionary";

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const dict = getDictionary(locale as keyof typeof dictionaries);

    return (
        <div
            className="
                min-h-screen
                flex
                flex-col
                bg-slate-50
                text-slate-900
                transition-colors
                duration-300
                dark:bg-slate-950
                dark:text-slate-100
            "
        >
            <Header dict={dict.header} />

            <main className="flex-1">
                <Hero dict={dict.hero} />
                <BentoIntro
                    hero={dict.hero}
                    education={dict.education}
                    experience={dict.experience}
                    projects={dict.projects}
                />
                <Projects dict={dict.projects} />
                <Education dict={dict.education} />
                <Experience dict={dict.experience} />
                <Contact dict={dict.contact} />
            </main>

            <Footer dict={dict.footer} />
        </div>
    );
}
