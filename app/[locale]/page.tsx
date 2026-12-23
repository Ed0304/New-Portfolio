import Header from "../components/header";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Work from "../components/work";
import AboutStory from "../components/about-story";
import Timeline from "../components/timeline";
import Specialties from "../components/specialties";
import ContactForm from "../components/contact";
import { getDictionary, dictionaries } from "../lib/getDictionary";

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const dict = getDictionary(locale as keyof typeof dictionaries);

    return (
        <div className="flex min-h-screen flex-col bg-paper text-ink transition-colors duration-300">
            <Header dict={dict.header} />

            <main className="flex-1">
                <Hero dict={dict.hero} />
                <Work dict={dict.projects} />
                <AboutStory
                    hero={dict.hero}
                    education={dict.education}
                />
                <Timeline
                    education={dict.education}
                    experience={dict.experience}
                />
                <Specialties
                    dict={dict.specialties}
                    projects={dict.projects.list}
                />
                <ContactForm
                    dict={dict.contact}
                    resumeLabel={dict.header.download}
                />
            </main>

            <Footer
                dict={dict.footer}
                nav={dict.header}
                locale={locale}
            />
        </div>
    );
}
