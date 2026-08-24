import React from "react";
import { Container } from "@/components/ui/Container";
import { ContactPanel } from "@/components/sections/ContactPanel";

export const metadata = {
  title: "Contacto",
  description: "Ubicación, horario de atención y canales de contacto del Instituto Superior de Formación Técnica N.º 195.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Atención e Información
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Contacto e Institución
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Estamos a tu disposición para orientarte sobre inscripciones, requisitos y actividades del instituto.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Contact Section */}
      <ContactPanel />
    </>
  );
}
