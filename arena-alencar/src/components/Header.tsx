import { contact, navItems } from "../content/site";
import { CTAButton } from "./CTAButton";

const visibleNavItems = navItems.filter((item) => ["#aluguel", "#fotos"].includes(item.href));

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-arena-black/88 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="text-lg font-black uppercase text-white">
          Arena <span className="text-arena-pink">Alencar</span>
        </a>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-white/70 lg:flex">
          {visibleNavItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-arena-pink">
              {item.label}
            </a>
          ))}
        </nav>
        <CTAButton href={contact.whatsappUrl} className="px-4 py-2 text-xs sm:text-sm">
          WhatsApp
        </CTAButton>
      </div>
    </header>
  );
}
