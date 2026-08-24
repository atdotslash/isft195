import React from "react";
import { studentContent } from "@/data/site-content";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Calendar, ExternalLink, FileText } from "lucide-react";

export const metadata = {
  title: "Estudiantes",
  description: "Espacio de la comunidad estudiantil del ISFT N.º 195. Calendario académico, trámites e información pública.",
};

export default function StudentPage() {
  const { hero, futureServices, usefulLinks } = studentContent;

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Comunidad Educativa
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

      {/* Services & Digital Ecosystem Preview */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <Container>
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
                Ecosistema de Servicios Digitales
              </span>
              <h2 className="text-2xl font-extrabold text-[#0A2540]">
                Herramientas Institucionales Proyectadas
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Accesos y plataformas en proceso de desarrollo y gestión técnica.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {futureServices.map((service, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <Badge variant="warning">{service.badge}</Badge>
                    <h3 className="text-lg font-bold text-[#0A2540]">{service.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 block pt-2 border-t border-slate-100">
                    Estado: {service.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Academic Calendar & Regulations */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-base">
                <Calendar className="h-5 w-5" />
                <span>Calendario Académico Orientativo</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                El cronograma oficial de exámenes finales, receso invernal e inscripción a asignaturas se publicará oportunamente en la cartelera institucional.
              </p>
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold text-slate-700">Inicio de Cursada:</span>
                  <span className="text-slate-600">A confirmar</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold text-slate-700">Receso Invernal:</span>
                  <span className="text-slate-600">Según calendario provincial</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">Turno de Finales:</span>
                  <span className="text-slate-600">Julio / Diciembre</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-base">
                <FileText className="h-5 w-5" />
                <span>Enlaces Útiles y Normativas</span>
              </div>
              <ul className="space-y-3">
                {usefulLinks.map((link, idx) => (
                  <li key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{link.title}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <p className="text-slate-600">{link.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
