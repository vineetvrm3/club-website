import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PodcastSection from "./components/PodcastSection";
import EventsSection from "./components/EventsSection";
import TeamSection from "./components/TeamSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-space-black text-white font-outfit selection:bg-neon-cyan selection:text-black">
      <Navbar />
      <HeroSection />
      <PodcastSection />
      <EventsSection />
      <TeamSection />
      <Footer />
    </div>
  );
}

export default App;
