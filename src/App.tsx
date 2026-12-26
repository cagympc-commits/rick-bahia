import {AboutSection} from './components/AboutSection';
import {ContentsSection} from './components/ContentsSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {OfferSection} from './components/OfferSection';

export default function App() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#070709] text-[#F5F2EB]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ContentsSection />
        <AboutSection />
        <OfferSection />
      </main>
      <Footer />
    </div>
  );
}
