import Header from './components/Header';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import TrustBadges from './components/TrustBadges';
import Contact from './components/Contact';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0C] text-[#A3A3A3] antialiased">
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <StatsCounter />
        <Services />
        <Portfolio />
        <Process />
        <TrustBadges />
        <Contact />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
