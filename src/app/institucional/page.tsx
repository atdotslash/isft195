import Image from "next/image";
import { Target, Eye, HeartHandshake, AlertCircle } from "lucide-react";
import { institutionalContent } from "@/data/site-content";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Institucional",
  description: "Presentación, Misión, Visión, Valores y Autoridades del Instituto Superior de Formación Técnica N.º 195 de Lima, Zárate.",
};

export default function InstitutionalPage() {
  const { presentation, missionVisionValues, authorities } = institutionalContent;

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Sobre Nuestra Institución
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Institucional — ISFT N.º 195
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {presentation.subtitle}
            </p>
          </div>
        </Container>
      </section>

      {/* Presentation Block */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Presentación Oficial
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                {presentation.title}
              </h2>
              {presentation.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/images/hero-campus-placeholder.jpg"
                  alt="Edificio Institucional del ISFT N.º 195"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-800 w-fit">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540]">Misión Institucional</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {missionVisionValues.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-800 w-fit">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540]">Visión Institucional</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {missionVisionValues.vision}
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Principios Fundamentales
              </span>
              <h3 className="text-2xl font-extrabold text-[#0A2540] mt-1">
                Valores Institucionales
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {missionVisionValues.values.map((val, idx) => (
                <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                    <HeartHandshake className="h-4 w-4 text-blue-600" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Authorities Placeholder Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-amber-100 text-amber-800 mx-auto">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0A2540]">
              Autoridades y Organigrama
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {authorities.notice}
            </p>
            <p className="text-xs text-slate-500 italic">
              {authorities.provisionalText}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
