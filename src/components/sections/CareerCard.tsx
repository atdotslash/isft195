import React from "react";
import Link from "next/link";
import { Clock, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import { Career } from "@/data/careers";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface CareerCardProps {
  career: Career;
}

export const CareerCard: React.FC<CareerCardProps> = ({ career }) => {
  return (
    <article className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div className="p-6 space-y-4">
        {/* Badges Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{career.level}</Badge>
          {!career.isOfficialVerified && (
            <Badge variant="warning">Provisorio / Orientativo</Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors leading-snug">
          <Link href={`/oferta-academica/${career.slug}`}>
            {career.name}
          </Link>
        </h3>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 gap-2 py-2 text-xs text-slate-600 border-y border-slate-100">
          <div className="flex items-center gap-1.5 font-medium">
            <Clock className="h-3.5 w-3.5 text-blue-600 shrink-0" />
            <span>{career.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <Calendar className="h-3.5 w-3.5 text-blue-600 shrink-0" />
            <span>{career.modality}</span>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
          {career.shortDescription}
        </p>

        {/* Key Profile Bullets */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
            Competencias Destacadas:
          </span>
          <ul className="space-y-1">
            {career.professionalProfile.slice(0, 2).map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500">
          Turno: {career.schedule.split(" ")[0]}
        </span>
        <Button href={`/oferta-academica/${career.slug}`} variant="primary" size="sm" className="gap-1.5">
          <span>Ver carrera</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </article>
  );
};
