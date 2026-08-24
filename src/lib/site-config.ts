/**
 * Configuración central del Portal Web Institucional — ISFT N.º 195
 * Instituto Superior de Formación Técnica N.º 195 (Lima, Zárate, BA)
 */

export interface SiteConfig {
  name: string;
  shortName: string;
  cue: string;
  jurisdiction: string;
  location: {
    city: string;
    party: string;
    province: string;
    country: string;
    addressPlaceholder: string;
  };
  plannedDomain: string;
  baseUrl: string;
  branding: {
    logoPath: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
  contact: {
    emailPlaceholder: string;
    phonePlaceholder: string;
    attentionHours: string;
  };
  social: {
    facebook: string | null;
    instagram: string | null;
    linkedin: string | null;
    youtube: string | null;
  };
}

export const siteConfig: SiteConfig = {
  name: "Instituto Superior de Formación Técnica N.º 195",
  shortName: "ISFT N.º 195",
  cue: "0622098",
  jurisdiction: "Dirección General de Cultura y Educación — Provincia de Buenos Aires",
  location: {
    city: "Lima",
    party: "Zárate",
    province: "Buenos Aires",
    country: "Argentina",
    addressPlaceholder: "Calle 11 N.º 450 (e/ 8 y 10), Lima, Partido de Zárate, Provincia de Buenos Aires",
  },
  plannedDomain: "isft195.edu.ar",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://isft195.edu.ar",
  branding: {
    logoPath: "/images/isft195-shield.png",
    primaryColor: "#0A2540",
    secondaryColor: "#0F2942",
    accentColor: "#0066CC",
  },
  contact: {
    emailPlaceholder: "contacto@isft195.edu.ar (provisorio)",
    phonePlaceholder: "(03487) Provisorio",
    attentionHours: "Lunes a Viernes de 18:00 a 22:00 hs.",
  },
  social: {
    facebook: null,
    instagram: null,
    linkedin: null,
    youtube: null,
  },
};
