import { CTAButton } from "./components/CTAButton";
import { contact } from "./content/site";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black p-8 text-white">
      <h1 className="text-4xl font-black">Arena Alencar</h1>
      <p className="mt-3 text-white/70">{contact.address}</p>
      <CTAButton href={contact.whatsappUrl} className="mt-6">
        Consultar horarios no WhatsApp
      </CTAButton>
    </main>
  );
}
