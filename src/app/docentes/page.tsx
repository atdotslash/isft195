import React from "react";
import { teacherContent } from "@/data/site-content";
import { Container } from "@/components/ui/Container";
import { CheckCircle2, Award } from "lucide-react";

export const metadata = {
  title: "Docentes",
  description: "Espacio de información para el cuerpo docente del ISFT N.º 195. Normativa, resoluciones y cobertura de cátedras.",
};

export default function TeacherPage() {
  const { hero, sections } = teacherContent;

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Cuerpo Docente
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

      {/* Main Content */}
      <section className="py-16 bg-slate-50 min-h-[50vh]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((sec, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl font-bold text-[#0A2540] border-b border-slate-200 pb-3 flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" />
                  <span>{sec.title}</span>
                </h2>
                <ul className="space-y-3">
                  {sec.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
