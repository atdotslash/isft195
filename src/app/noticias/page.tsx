import React from "react";
import { newsData } from "@/data/news";
import { Container } from "@/components/ui/Container";
import { NewsCard } from "@/components/sections/NewsCard";

export const metadata = {
  title: "Noticias e Información",
  description: "Novedades institucionales, anuncios académicos y comunicados del ISFT N.º 195.",
};

export default function NewsIndexPage() {
  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Prensa e Información
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Novedades e Información Institucional
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Comunicados oficiales, eventos académicos e información relevante para nuestra comunidad.
            </p>
          </div>
        </Container>
      </section>

      {/* News Grid */}
      <section className="py-16 bg-slate-50 min-h-[50vh]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {newsData.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
