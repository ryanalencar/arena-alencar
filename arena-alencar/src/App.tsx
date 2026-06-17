import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PhotoGallery } from "./components/PhotoGallery";
import { RentalOptions } from "./components/RentalOptions";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <Header />
      <Hero />
      <RentalOptions />
      <PhotoGallery />
    </main>
  );
}
