import React from "react";
import { careersData } from "@/data/careers";
import { Container } from "@/components/ui/Container";
import { CareerCard } from "@/components/sections/CareerCard";
import { AlertCircle } from "lucide-react";

export const metadata = {
  title: "Oferta Académica",
  description: "Tecnicaturas Superiores en Seguridad e Higiene, Análisis de Sistemas, Mantenimiento Industrial y Logística en el ISFT N.º 195.",
};

export default function AcademicOfferPage() {
  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Formación Profesional Superior
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Oferta Académica — Tecnicaturas Superiores
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Carreras técnicas de nivel superior orientadas a la inserción laboral y el desarrollo tecnológico en Lima, Zárate y la región.
            </p>
          </div>
        </Container>
      </section>

      {/* Provisional Notice */}
      <section className="py-6 bg-amber-50 border-b border-amber-200 text-amber-950 text-xs">
        <Container>
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Estado de la Información Académica:</strong> Los planes de estudio, duraciones y competencias aquí detallados corresponden a la estructura de referencia proyectada para las Tecnicaturas Superiores del ISFT N.º 195. La confirmación oficial de apertura y comisiones se publicará en el cronograma de inscripción.
            </div>
          </div>
        </Container>
      </section>

      {/* Careers Grid */}
      <section className="py-16 bg-slate-50 min-h-[50vh]">
        <Container>
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-[#0A2540]">
                  Tecnicaturas Disponibles ({careersData.length})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Títulos con validez oficial otorgados por la Dirección General de Cultura y Educación.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {careersData.map((career) => (
                <CareerCard key={career.id} career={career} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
