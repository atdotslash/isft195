import React from "react";
import { GraduationCap, Building2, ShieldCheck, Clock } from "lucide-react";
import { Container } from "../ui/Container";

export const StatsStrip: React.FC = () => {
  const items = [
    {
      icon: GraduationCap,
      value: "Nivel Superior",
      label: "Educación Técnica Gratuita",
      sub: "Provincia de Buenos Aires"
    },
    {
      icon: Building2,
      value: "Corredor Industrial",
      label: "Lima · Zárate · BA",
      sub: "Articulación Productiva"
    },
    {
      icon: ShieldCheck,
      value: "CUE 0622098",
      label: "Validez Oficial",
      sub: "Títulos de Alcance Nacional"
    },
    {
      icon: Clock,
      value: "Turno Vespertino",
      label: "18:00 a 22:15 hs",
      sub: "Compatible con empleo"
    }
  ];

  return (
    <section className="bg-slate-900 text-white py-10 border-y border-slate-800">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center sm:items-start gap-4 p-4 rounded-lg bg-slate-800/60 border border-slate-700/50">
                <div className="p-3 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                    {item.value}
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-blue-200 mt-0.5">
                    {item.label}
                  </p>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {item.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
