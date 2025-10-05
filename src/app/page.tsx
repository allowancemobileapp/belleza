import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import Offerings from '@/components/landing/offerings';
import Contact from '@/components/landing/contact';
import Faq from '@/components/landing/faq';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Offerings />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
