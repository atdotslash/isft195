/**
 * Estructura de Noticias e Información Institucional del ISFT N.º 195
 * Nota: Contenido de muestra y demostración técnica para la versión MVP.
 */

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: "Institucional" | "Académica" | "Ingreso" | "Vinculación" | "Eventos";
  image: string;
  featured: boolean;
  isDemo: boolean;
}

export const newsData: NewsArticle[] = [
  {
    id: "noticia-1",
    slug: "presentacion-oficial-portal-web-isft-195",
    title: "Lanzamiento de la versión preliminar del Portal Web Institucional del ISFT N.º 195",
    excerpt: "El Instituto Superior de Formación Técnica N.º 195 presenta su nuevo espacio digital público para la comunidad educativa de Lima y el Partido de Zárate.",
    content: `El Instituto Superior de Formación Técnica N.º 195 (CUE 0622098) inicia formalmente el despliegue de su plataforma web institucional preliminar.

Este portal tiene como objetivo principal brindar acceso claro, transparente e inclusivo a toda la información académica, administrativa e institucional de la entidad. A través de este espacio, futuros ingresantes, estudiantes, docentes y empresas de la región podrán consultar la oferta formativa, normativas, fechas clave y canales directos de contacto.

"La puesta en marcha de esta herramienta digital representa un hito fundamental para consolidar la presencia institucional en la localidad de Lima y potenciar la articulación con el entramado productivo local", señalaron autoridades del proyecto.

En las próximas semanas se continuará actualizando el catálogo oficial de carreras, normativas vigentes y el cronograma académico correspondiente al ciclo lectivo.`,
    date: "23 de Agosto de 2026",
    category: "Institucional",
    image: "/images/hero-campus-placeholder.jpg",
    featured: true,
    isDemo: true
  },
  {
    id: "noticia-2",
    slug: "jornada-articulacion-tecnologica-sector-productivo-zarate-lima",
    title: "Jornada de Articulación entre la Educación Técnica Superior y el Sector Productivo Regional",
    excerpt: "Representantes del ámbito industrial y educativo se reunieron para coordinar futuras prácticas profesionalizantes e innovaciones de formación técnica.",
    content: `Se llevó a cabo una mesa de trabajo institucional orientada a fortalecer los vínculos entre las carreras técnicas del ISFT N.º 195 y las demandas tecnológicas de las plantas industriales de Lima y Zárate.

Durante la jornada se abordaron ejes estratégicos como el desarrollo de habilidades en automatización, seguridad industrial, mantenimiento predictivo y logística sustentable.

Las prácticas profesionalizantes constituyeron el núcleo de la discusión, destacando la importancia de brindar a las y los estudiantes experiencias formativas reales en entornos de alta complejidad tecnológica.`,
    date: "18 de Agosto de 2026",
    category: "Vinculación",
    image: "/images/workshop-placeholder.jpg",
    featured: true,
    isDemo: true
  },
  {
    id: "noticia-3",
    slug: "informacion-orientativa-ingreso-2027",
    title: "Información preliminar sobre el proceso de ingreso y requisitos documentales",
    excerpt: "Orientación para las y los aspirantes a carreras técnicas superiores. Requisitos generales y documentación provisoria.",
    content: `El ISFT N.º 195 pone a disposición de la comunidad los criterios generales y requisitos administrativos requeridos para la inscripción a las Tecnicaturas Superiores.

Requisitos principales:
1. Título Secundario o Certificado de Título en Trámite.
2. Documento Nacional de Identidad (DNI) fotocopia y original.
3. Partida de Nacimiento.
4. Planilla de inscripción institucional.

Las fechas definitivas de apertura de inscripción y talleres iniciales de ambientación serán publicadas a través de este portal oficial en los canales correspondientes.`,
    date: "10 de Agosto de 2026",
    category: "Ingreso",
    image: "/images/students-workshop-placeholder.jpg",
    featured: false,
    isDemo: true
  },
  {
    id: "noticia-4",
    slug: "incorporacion-equipamiento-laboratorio-tecnologico",
    title: "Avances en la adecuación de talleres y laboratorios de formación técnica",
    excerpt: "Adecuación de espacios pedagógicos e instrumental técnico para la enseñanza práctica en automatización y electrónica.",
    content: `Como parte del plan de fortalecimiento educativo, se avanza en la preparación de entornos de aprendizaje de física, química y sistemas de automatización industrial.

Contar con equipamiento adecuado permite que los estudiantes desarrollen destrezas reales de simulación y diagnóstico desde los primeros años de cursada.`,
    date: "02 de Agosto de 2026",
    category: "Académica",
    image: "/images/lab-placeholder.jpg",
    featured: false,
    isDemo: true
  }
];
