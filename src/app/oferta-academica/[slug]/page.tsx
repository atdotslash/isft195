import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { careersData } from "@/data/careers";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Clock, Calendar, MapPin, CheckCircle2, ArrowLeft, BookOpen, GraduationCap, Briefcase } from "lucide-react";

interface CareerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const career = careersData.find((c) => c.slug === slug);
  if (!career) return { title: "Carrera no encontrada" };

  return {
    title: career.name,
    description: career.shortDescription,
  };
}

export async function generateStaticParams() {
  return careersData.map((career) => ({
    slug: career.slug,
  }));
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const career = careersData.find((c) => c.slug === slug);

  if (!career) {
    notFound();
  }

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="space-y-4">
            <Link
              href="/oferta-academica"
              className="inline-flex items-center gap-1.5 text-xs text-blue-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Volver a Oferta Académica</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{career.level}</Badge>
              {!career.isOfficialVerified && (
                <Badge variant="warning">Provisorio / Orientativo</Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {career.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              {career.shortDescription}
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Full Description */}
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-[#0A2540] border-b border-slate-200 pb-2">
                  Descripción y Objetivos de la Carrera
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {career.fullDescription}
                </p>
              </div>

              {/* Professional Profile */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#0A2540] border-b border-slate-200 pb-2 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                  <span>Perfil Profesional del Egresado</span>
                </h2>
                <ul className="space-y-2.5">
                  {career.professionalProfile.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Occupational Fields */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#0A2540] border-b border-slate-200 pb-2 flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  <span>Campo Ocupacional y Salida Laboral</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {career.occupationalFields.map((field, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                      <span>{field}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum Overview */}
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-[#0A2540] border-b border-slate-200 pb-2 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span>Estructura Curricular Orientativa</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {career.curriculumOverview.map((yearBlock) => (
                    <div key={yearBlock.year} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="px-3 py-1 bg-[#0A2540] text-white text-xs font-bold rounded-md w-fit">
                        {yearBlock.year}.º Año
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {yearBlock.subjects.map((sub, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Summary Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold text-[#0A2540] border-b border-slate-200 pb-3">
                  Ficha Técnica de la Carrera
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <strong className="block uppercase text-[10px] text-slate-500 font-bold tracking-wider">Título a Otorgar</strong>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{career.titleGranted}</span>
                  </div>

                  <div>
                    <strong className="block uppercase text-[10px] text-slate-500 font-bold tracking-wider">Duración</strong>
                    <span className="font-semibold text-slate-900 mt-0.5 block flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-blue-600" />
                      {career.duration}
                    </span>
                  </div>

                  <div>
                    <strong className="block uppercase text-[10px] text-slate-500 font-bold tracking-wider">Modalidad</strong>
                    <span className="font-semibold text-slate-900 mt-0.5 block flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      {career.modality}
                    </span>
                  </div>

                  <div>
                    <strong className="block uppercase text-[10px] text-slate-500 font-bold tracking-wider">Horario de Cursada</strong>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{career.schedule}</span>
                  </div>

                  <div>
                    <strong className="block uppercase text-[10px] text-slate-500 font-bold tracking-wider">Sede</strong>
                    <span className="font-semibold text-slate-900 mt-0.5 block flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      {siteConfig.location.city}, Zárate
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <Button href="/ingreso" variant="primary" size="md" className="w-full">
                    Información de Ingreso
                  </Button>
                  <Button href="/contacto" variant="outline" size="md" className="w-full">
                    Consultar por esta carrera
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
