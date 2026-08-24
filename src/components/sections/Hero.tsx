import React from "react";
import Image from "next/image";
import { BookOpen, UserCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0A2540] text-white overflow-hidden py-16 sm:py-24 lg:py-28">
      {/* Background Image with Institutional Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-campus-placeholder.jpg"
          alt="Edificio y campus del Instituto Superior de Formación Técnica N.º 195"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/90 to-[#0A2540]/75" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl space-y-6">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs sm:text-sm font-semibold backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 text-blue-400 shrink-0" />
            <span>Educación Técnica Superior Pública · CUE {siteConfig.cue}</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {siteConfig.name}
          </h1>

          {/* Subtitle / Proposition */}
          <p className="text-base sm:text-xl text-slate-200 font-normal leading-relaxed">
            Formación técnica superior de excelencia orientada a los desafíos productivos, tecnológicos e industriales del presente y del futuro en Lima y el Partido de Zárate.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Button href="/oferta-academica" variant="secondary" size="lg" className="gap-2">
              <BookOpen className="h-5 w-5" />
              Conocé nuestras carreras
            </Button>
            <Button href="/ingreso" variant="outline" size="lg" className="gap-2 bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm">
              <UserCheck className="h-5 w-5" />
              Información de ingreso
            </Button>
          </div>

          {/* Quick Context Strip */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <span className="flex items-center gap-2">
              <strong className="text-white font-bold">Ubicación:</strong> Lima, Zárate, BA
            </span>
            <span className="flex items-center gap-2">
              <strong className="text-white font-bold">Títulos:</strong> Validez Oficial Provincial
            </span>
            <span className="flex items-center gap-2">
              <strong className="text-white font-bold">Modalidad:</strong> Presencial / Vespertino
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};
