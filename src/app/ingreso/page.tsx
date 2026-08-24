import React from "react";
import { admissionsContent } from "@/data/site-content";
import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CheckCircle2, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Ingreso",
  description: "Requisitos, documentación, pasos de inscripción y preguntas frecuentes para ingresar al ISFT N.º 195.",
};

export default function AdmissionsPage() {
  const { hero, steps, requirements, faqs } = admissionsContent;

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Proceso de Admisión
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

      {/* Provisional Dates Notice */}
      <section className="py-6 bg-amber-50 border-b border-amber-200 text-amber-950 text-xs">
        <Container>
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Fechas de Inscripción:</strong> Próximamente se publicarán las fechas oficiales y cronograma definitivo de apertura de pre-inscripción y talleres de ambientación para el próximo ciclo lectivo.
            </div>
          </div>
        </Container>
      </section>

      {/* Steps Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Paso a Paso
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              ¿Cómo ingresar al ISFT N.º 195?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                <span className="text-3xl font-black text-blue-600/30 font-mono block">
                  {step.number}
                </span>
                <h3 className="text-base font-bold text-[#0A2540]">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <Container>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Documentación Requerida
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
                Requisitos para Formalizar la Inscripción
              </h2>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <ul className="space-y-3">
                {requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Preguntas Frecuentes
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
                Respuestas a Dudas Habituales
              </h2>
            </div>

            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
