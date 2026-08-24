"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, MapPin, Award, GraduationCap } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { label: string; href: string }[];
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose, navItems }) => {
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navegación móvil institucional"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-white shadow-2xl transition-transform flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#0A2540] text-white">
          <div className="flex items-center gap-3">
            <Image
              src={siteConfig.branding.logoPath}
              alt="Escudo ISFT 195"
              width={36}
              height={44}
              className="h-10 w-auto object-contain"
            />
            <div>
              <span className="block text-sm font-bold tracking-tight">ISFT N.º 195</span>
              <span className="block text-[11px] text-blue-200 uppercase font-medium">Lima · Zárate</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-blue-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Cerrar menú de navegación"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Links Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-[#0A2540] font-semibold border-l-4 border-[#0A2540]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#0A2540]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Drawer Footer Info */}
        <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Award className="h-4 w-4 text-blue-600 shrink-0" />
            <span>CUE: {siteConfig.cue} (Oficial)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <MapPin className="h-4 w-4 text-blue-600 shrink-0" />
            <span>{siteConfig.location.city}, {siteConfig.location.party}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <GraduationCap className="h-4 w-4 text-blue-600 shrink-0" />
            <span>Educación Técnica Superior Pública</span>
          </div>
        </div>
      </div>
    </div>
  );
};
