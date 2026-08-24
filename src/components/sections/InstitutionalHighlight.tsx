import React from "react";
import Image from "next/image";
import { Cpu, ShieldCheck, Zap, Network } from "lucide-react";
import { Container } from "../ui/Container";

export const InstitutionalHighlight: React.FC = () => {
  const highlights = [
    {
      icon: Cpu,
      title: "Tecnología de Vanguardia",
      description: "Formación práctica orientada a automatización, electrónica, sistemas y mantenimiento industrial de alta precisión."
    },
    {
      icon: ShieldCheck,
      title: "Seguridad e Higiene Industrial",
      description: "Prevención, gestión de riesgos laborales y normativas vigentes para plantas industriales complejas."
    },
    {
      icon: Network,
      title: "Vinculación Productiva",
      description: "Prácticas profesionalizantes integradas con el Polo Industrial Zárate-Campana-Lima."
    },
    {
      icon: Zap,
      title: "Inclusión y Desarrollo",
      description: "Educación superior pública gratuita pensada para potenciar el crecimiento profesional de nuestra comunidad."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with overlay badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <Image
                src="/images/lab-placeholder.jpg"
                alt="Laboratorio técnico del ISFT N.º 195"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 text-[#0A2540] shadow-lg">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 block">
                  Educación Técnica Aplicada
                </span>
                <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                  Entornos reales de práctica y formación científica para impulsar el trabajo técnico calificado.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                ¿Por qué elegir el ISFT N.º 195?
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
                Compromiso con la Calidad Académica y el Desarrollo Regional
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Nuestra propuesta pedagógica combina una sólida preparación conceptual con experiencia operativa en laboratorio y talleres, garantizando la inserción rápida de nuestros egresados en el mercado laboral.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-700 w-fit">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0A2540]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
