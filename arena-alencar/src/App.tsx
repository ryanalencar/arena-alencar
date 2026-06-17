import { FinalCTA } from "./components/FinalCTA";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Infrastructure } from "./components/Infrastructure";
import { LocationContact } from "./components/LocationContact";
import { PhotoGallery } from "./components/PhotoGallery";
import { RentalOptions } from "./components/RentalOptions";
import { SportsSection } from "./components/SportsSection";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <Header />
      <Hero />
      <RentalOptions />
      <PhotoGallery />
      <Infrastructure />
      <SportsSection />
      <LocationContact />
      <FinalCTA />
    </main>
  );
}
