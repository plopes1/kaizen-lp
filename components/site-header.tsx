"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { CHECKOUT_URL, PRICING_ANCHOR } from "@/lib/constants";

const navLinks = [
  { label: "Por que Horus", href: "#why" },
  { label: "Como funciona", href: "#how" },
  { label: "FAQ", href: "#faq" },
];

const SUPPORT_EMAIL = "suporte@horus.com";

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 8h16M4 16h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const linkClass = `whitespace-nowrap text-[15px] font-normal transition-colors duration-500 ${
    isScrolled
      ? "text-white/90 hover:text-white"
      : "text-gray-400 hover:text-gray-600"
  }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-5 sm:px-4 sm:pt-6 lg:px-6">
        <nav
          className={`relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-2 transition-all duration-500 ease-out sm:px-7 sm:py-2.5 lg:px-10 ${
            isScrolled
              ? "rounded-full bg-[#3D454C]/90 shadow-[0_10px_32px_rgba(0,0,0,0.18)] backdrop-blur-sm"
              : "rounded-full bg-transparent shadow-none"
          }`}
        >
          <a href="/" className="flex shrink-0 items-center">
            <Image
              src="/kaizen-removebg-preview.png"
              alt="Horus"
              width={56}
              height={56}
              priority
              className={`h-12 w-12 object-contain transition-all duration-500 sm:h-14 sm:w-14 ${
                isScrolled ? "brightness-0 invert" : ""
              }`}
            />
          </a>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex xl:gap-10">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <a
              href={CHECKOUT_URL}
              className={`rounded-full px-3.5 py-1.5 text-sm font-normal transition-all duration-500 sm:hidden sm:px-4 sm:py-2 sm:text-[15px] ${
                isScrolled
                  ? "bg-white/20 text-white hover:bg-white/30"
                  : "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
              }`}
            >
              Começar
            </a>
            <a
              href={PRICING_ANCHOR}
              className={`hidden rounded-full px-3.5 py-1.5 text-sm font-normal transition-all duration-500 sm:inline sm:px-4 sm:py-2 sm:text-[15px] ${
                isScrolled
                  ? "bg-white/20 text-white hover:bg-white/30"
                  : "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
              }`}
            >
              Iniciar meu plano
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-500 lg:hidden ${
                isScrolled
                  ? "text-white hover:bg-white/10"
                  : "text-gray-900 hover:bg-gray-100"
              }`}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={closeMenu}
          className={`absolute inset-0 bg-[#8FA1AA]/35 backdrop-blur-[2px] transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute inset-0 flex flex-col bg-white/82 backdrop-blur-xl transition-transform duration-300 ease-out ${
            isMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 pb-4 pt-6 sm:px-6 sm:pt-7">
            <a href="/" onClick={closeMenu} className="flex shrink-0 items-center">
              <Image
                src="/kaizen-removebg-preview.png"
                alt="Horus"
                width={48}
                height={48}
                className="h-10 w-10 object-contain"
              />
            </a>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Fechar menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-900 transition-colors hover:bg-gray-100"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-8 sm:px-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-gray-400">
              MENU PRINCIPAL /
            </p>

            <nav className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-lg font-normal leading-snug tracking-[-0.01em] text-gray-900 transition-colors hover:text-gray-600"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={PRICING_ANCHOR}
                onClick={closeMenu}
                className="text-lg font-normal leading-snug tracking-[-0.01em] text-gray-900 transition-colors hover:text-gray-600"
              >
                Iniciar meu plano
              </a>
            </nav>

            <div className="mt-8 border-t border-gray-200 pt-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-gray-400">
                HORUS /
              </p>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                onClick={closeMenu}
                className="mt-3 inline-block text-base font-normal leading-snug text-gray-900 transition-colors hover:text-gray-600"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
