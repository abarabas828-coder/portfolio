import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';

export default function Home() {
    return (
        <main className="min-h-screen bg-zinc-950 overflow-x-hidden">
            <Navbar />
            <Hero />
            <Services />
            <Projects />
            <Reviews />
            <Contact />

            {/* Опциональный Footer */}
            {/* <Footer /> */}
        </main>
    );
}