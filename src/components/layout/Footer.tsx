import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Award, ShieldCheck, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "../ui/Container";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A2540] text-slate-300 border-t border-blue-900/60" aria-label="Pie de página institucional">
      {/* Main Footer Links & Info */}
      <div className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-12">
            {/* Column 1: Institutional identity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  src={siteConfig.branding.logoPath}
                  alt="Escudo ISFT 195"
                  width={44}
                  height={54}
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <span className="block text-lg font-bold text-white tracking-tight">ISFT N.º 195</span>
                  <span className="block text-xs text-blue-200 uppercase font-semibold">Educación Superior Técnica</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Instituto Superior de Formación Técnica N.º 195. Institución pública de nivel superior orientada a la excelencia académica y la formación profesional en Lima, Partido de Zárate, Provincia de Buenos Aires.
              </p>

              <div className="pt-2 text-xs space-y-2">
                <div className="flex items-center gap-2 text-blue-200 font-semibold">
                  <Award className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>CUE: {siteConfig.cue}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>DGCyE — Provincia de Buenos Aires</span>
                </div>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-blue-800/80 pb-2">
                Navegación Institucional
              </h3>
              <ul className="space-y-2.5 text-xs font-medium">
                <li>
                  <Link href="/institucional" className="hover:text-white hover:underline transition-colors">
                    Institucional (Misión, Visión, Valores)
                  </Link>
                </li>
                <li>
                  <Link href="/oferta-academica" className="hover:text-white hover:underline transition-colors">
                    Oferta Académica (Tecnicaturas Superiores)
                  </Link>
                </li>
                <li>
                  <Link href="/ingreso" className="hover:text-white hover:underline transition-colors">
                    Ingreso y Requisitos de Admisión
                  </Link>
                </li>
                <li>
                  <Link href="/vinculacion" className="hover:text-white hover:underline transition-colors">
                    Vinculación Tecnológica y Prácticas
                  </Link>
                </li>
                <li>
                  <Link href="/noticias" className="hover:text-white hover:underline transition-colors">
                    Novedades e Información Institucional
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Community Link Areas */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-blue-800/80 pb-2">
                Comunidad Educativa
              </h3>
              <ul className="space-y-2.5 text-xs font-medium">
                <li>
                  <Link href="/estudiantes" className="hover:text-white hover:underline transition-colors">
                    Espacio Estudiantes & Calendario
                  </Link>
                </li>
                <li>
                  <Link href="/docentes" className="hover:text-white hover:underline transition-colors">
                    Espacio Docentes & Normativa
                  </Link>
                </li>
                <li>
                  <Link href="/contacto" className="hover:text-white hover:underline transition-colors">
                    Atención al Público & Consultas
                  </Link>
                </li>
                <li>
                  <span className="text-slate-400 italic block mt-2">
                    Futuros accesos: Campus Virtual, SIU & Correo Institucional
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 4: Location & Contact */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-blue-800/80 pb-2">
                Ubicación y Contacto
              </h3>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{siteConfig.location.addressPlaceholder}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>{siteConfig.contact.attentionHours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>{siteConfig.contact.emailPlaceholder}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>{siteConfig.contact.phonePlaceholder}</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Sub-footer Copyright & Provisional Disclaimer */}
      <div className="bg-[#071B30] py-6 text-xs text-slate-400 border-t border-blue-900/80">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p>
                © {new Date().getFullYear()} ISFT N.º 195 — Instituto Superior de Formación Técnica N.º 195. Todos los derechos reservados.
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Dominio oficial planificado: <span className="font-mono text-slate-400">{siteConfig.plannedDomain}</span>
              </p>
            </div>

            <div className="bg-blue-950/80 border border-blue-800/60 px-3 py-1.5 rounded text-[11px] text-blue-200">
              Contenido institucional en proceso de actualización continua. Portal Web Institucional (Versión Preliminar).
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};
