import React from "react";
import Image from "next/image";
import { vinculacionContent } from "@/data/site-content";
import { Container } from "@/components/ui/Container";
import { Handshake } from "lucide-react";

export const metadata = {
  title: "Vinculación Tecnológica",
  description: "Articulación entre la formación técnica superior del ISFT N.º 195 y el sector productivo de Lima y Zárate.",
};

export default function VinculacionPage() {
  const { hero, pillars } = vinculacionContent;

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Sinergia Educativo-Productiva
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {hero.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {hero.subtitle}
            </p>
          </div>
        </Container>
      </section>

      {/* Intro Feature */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Polo Industrial Lima-Zárate
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                Integración Directa con la Producción e Innovación
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                El Partido de Zárate constituye uno de los polos industriales y logísticos más relevantes del país, albergando complejos siderúrgicos, automotrices, químicos, portuarios y de generación de energía.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                El ISFT N.º 195 orienta sus contenidos y prácticas profesionalizantes a satisfacer las demandas de calificación técnica requeridas por este entramado en constante actualización tecnológica.
              </p>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/images/workshop-placeholder.jpg"
                  alt="Prácticas e industrialización técnica en Zárate-Lima"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Strategic Pillars */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Pilares de Vinculación
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              Ejes Estratégicos de Cooperación
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-800 w-fit">
                  <Handshake className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2540]">{p.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
