"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, MapPin, Clock, Award } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { MobileNav } from "./MobileNav";
import { Container } from "../ui/Container";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Institucional", href: "/institucional" },
  { label: "Oferta Académica", href: "/oferta-academica" },
  { label: "Ingreso", href: "/ingreso" },
  { label: "Estudiantes", href: "/estudiantes" },
  { label: "Docentes", href: "/docentes" },
  { label: "Vinculación", href: "/vinculacion" },
  { label: "Noticias", href: "/noticias" },
  { label: "Contacto", href: "/contacto" },
];

export const Header: React.FC = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full z-40 sticky top-0 bg-white border-b border-slate-200 transition-all duration-200">
      {/* Top Bar - Institutional Context */}
      <div className="bg-[#0A2540] text-slate-200 text-xs py-2 border-b border-blue-900/40">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-slate-300">
              <span className="font-semibold text-white tracking-wide flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                CUE: {siteConfig.cue}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                {siteConfig.location.city}, {siteConfig.location.party}
              </span>
              <span className="hidden lg:inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                {siteConfig.contact.attentionHours}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="bg-blue-900/60 text-blue-200 px-2.5 py-0.5 rounded-full border border-blue-700/50">
                Portal Institucional Preliminar
              </span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navbar */}
      <div className={`transition-all duration-200 ${scrolled ? "py-2.5 shadow-md bg-white/98 backdrop-blur-md" : "py-3 bg-white"}`}>
        <Container>
          <div className="flex items-center justify-between">
            {/* Institutional Brand / Shield Logo */}
            <Link
              href="/"
              className="flex items-center gap-3.5 group focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-lg p-1"
            >
              <div className="relative h-12 w-10 sm:h-14 sm:w-11 transition-transform group-hover:scale-105">
                <Image
                  src={siteConfig.branding.logoPath}
                  alt="Escudo Oficial ISFT N.º 195"
                  fill
                  sizes="56px"
                  priority
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-xl font-extrabold text-[#0A2540] tracking-tight leading-none group-hover:text-blue-700 transition-colors">
                  ISFT N.º 195
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-600 tracking-wider uppercase mt-1">
                  Instituto Superior de Formación Técnica
                </span>
                <span className="text-[10px] text-slate-500 font-medium hidden sm:block">
                  Lima · Zárate · Provincia de Buenos Aires
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5" aria-label="Navegación principal">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 text-xs xl:text-sm font-semibold rounded-md transition-all duration-150 ${
                      isActive
                        ? "bg-blue-50 text-[#0A2540] font-bold border-b-2 border-[#0A2540]"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#0A2540]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-slate-700 hover:text-[#0A2540] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              aria-label="Abrir menú de navegación móvil"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </Container>
      </div>

      {/* Accessible Mobile Nav Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        navItems={navItems}
      />
    </header>
  );
};
