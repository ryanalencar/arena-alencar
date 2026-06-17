import type { ReactNode } from "react";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
};

const variants = {
  primary: "bg-arena-pink text-white shadow-glow hover:-translate-y-0.5 hover:bg-arena-pinkSoft",
  secondary: "border border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:border-arena-pink/70",
  dark: "bg-arena-black text-white hover:-translate-y-0.5 hover:bg-arena-graphite"
};

export function CTAButton({ href, children, variant = "primary", className = "" }: CTAButtonProps) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
