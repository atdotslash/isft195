import React from "react";
import { ArrowRight, BookOpen, UserCheck, Newspaper, Sparkles } from "lucide-react";
import { careersData } from "@/data/careers";
import { newsData } from "@/data/news";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/sections/Hero";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { CareerCard } from "@/components/sections/CareerCard";
import { NewsCard } from "@/components/sections/NewsCard";
import { InstitutionalHighlight } from "@/components/sections/InstitutionalHighlight";
import { ContactPanel } from "@/components/sections/ContactPanel";

export default function HomePage() {
  const featuredCareers = careersData.filter((c) => c.featured);
  const featuredNews = newsData.slice(0, 3);

  return (
    <>
      {/* Hero Banner */}
      <Hero />

      {/* Stats & Key Metrics Strip */}
      <StatsStrip />

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
              Bienvenida Institucional
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight leading-tight">
              Educación Técnica Superior al Servicio de la Comunidad de Lima y Zárate
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              El {siteConfig.name} (CUE {siteConfig.cue}) es una institución pública de nivel superior orientada a brindar formación profesional, científica y tecnológica relevante para el polo productivo e industrial de la región.
            </p>
            <div className="pt-2 flex justify-center">
              <Button href="/institucional" variant="outline" size="sm" className="gap-2">
                <span>Conocé nuestra historia e identidad</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Academic Offer */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                Formación Profesional
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
                Oferta Académica Destacada
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
                Tecnicaturas superiores de 3 años con validez oficial y enfoque práctico intensivo.
              </p>
            </div>
            <Button href="/oferta-academica" variant="primary" size="md" className="gap-2 shrink-0">
              <BookOpen className="h-4 w-4" />
              <span>Ver todas las carreras</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredCareers.map((career) => (
              <CareerCard key={career.id} career={career} />
            ))}
          </div>
        </Container>
      </section>

      {/* Institutional Highlights */}
      <InstitutionalHighlight />

      {/* Featured News */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                Novedades e Información
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] tracking-tight">
                Últimas Noticias Institucionales
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Comunicados oficiales, jornadas de articulación y noticias académicas.
              </p>
            </div>
            <Button href="/noticias" variant="outline" size="md" className="gap-2 shrink-0">
              <Newspaper className="h-4 w-4" />
              <span>Ver más noticias</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {featuredNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </Container>
      </section>

      {/* Call to Action admissions banner */}
      <section className="bg-[#0A2540] text-white py-16 relative overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                Ingreso 2027 · Educación Pública Gratuita
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                ¿Querés ser parte de la comunidad del ISFT N.º 195?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Consultá la documentación requerida, pasos administrativos y preguntas frecuentes para iniciar tu inscripción.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <Button href="/ingreso" variant="secondary" size="lg" className="w-full gap-2">
                <UserCheck className="h-5 w-5" />
                Información de Ingreso
              </Button>
              <Button href="/contacto" variant="outline" size="lg" className="w-full text-white border-white/30 hover:bg-white/10 gap-2">
                Realizar una consulta
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <ContactPanel />
    </>
  );
}
