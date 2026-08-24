/**
 * Estructura de Oferta Académica del ISFT N.º 195
 * Nota: Datos con marcas explícitas de estado provisorio/orientativo.
 */

export interface Career {
  id: string;
  slug: string;
  name: string;
  titleGranted: string;
  level: string;
  duration: string;
  modality: "Presencial" | "Semipresencial" | "Virtual (A distancia)";
  schedule: string;
  shortDescription: string;
  fullDescription: string;
  professionalProfile: string[];
  occupationalFields: string[];
  curriculumOverview: {
    year: number;
    subjects: string[];
  }[];
  featured: boolean;
  isOfficialVerified: boolean;
}

export const careersData: Career[] = [
  {
    id: "seguridad-higiene",
    slug: "tecnicatura-superior-en-seguridad-e-higiene-en-el-trabajo",
    name: "Tecnicatura Superior en Seguridad e Higiene en el Trabajo",
    titleGranted: "Técnico/a Superior en Seguridad e Higiene en el Trabajo",
    level: "Educación Superior Técnica Non Universitaria",
    duration: "3 Años (2.100 horas reloj)",
    modality: "Presencial",
    schedule: "Vespertino (18:00 a 22:15 hs)",
    shortDescription: "Formación profesional estratégica para la gestión integral de riesgos de trabajo, prevención ambiental e higiene laboral en complejos industriales y de servicios.",
    fullDescription: "La carrera capacita profesionales aptos para evaluar riesgos laborales, planificar y desarrollar programas de higiene y seguridad en plantas industriales, obras y empresas de servicios de la región Zárate-Campana-Lima. Brinda competencias operativas y normativas vigentes según las reglamentaciones nacionales de la Superintendencia de Riesgos del Trabajo (SRT).",
    professionalProfile: [
      "Elaboración de diagnósticos de condiciones y medio ambiente de trabajo (CyMAT).",
      "Planificación y ejecución de programas de capacitación preventiva.",
      "Auditoría e inspección técnica de plantas industriales e instalaciones.",
      "Diseño de planes de evacuación y respuesta ante emergencias de envergadura."
    ],
    occupationalFields: [
      "Servicios internos y externos de Higiene y Seguridad Laboral.",
      "Industrias manufactureras, químicas, automotrices y logísticas.",
      "Obras de ingeniería civil, arquitectura y montaje industrial.",
      "Aseguradoras de Riesgos del Trabajo (ART) y organismos de control."
    ],
    curriculumOverview: [
      {
        year: 1,
        subjects: ["Física I", "Química General e Industrial", "Medios de Representación", "Seguridad I", "Higiene I", "Inglés Técnico I", "Práctica Profesionalizante I"]
      },
      {
        year: 2,
        subjects: ["Física II", "Higiene II (Toxicología y Radiaciones)", "Seguridad II (Incendios y Explosiones)", "Ergonomía", "Organización Industrial", "Práctica Profesionalizante II"]
      },
      {
        year: 3,
        subjects: ["Seguridad III (Riesgo Eléctrico y Químico)", "Higiene III (Ruido, Vibraciones e Iluminación)", "Derecho del Trabajo y Legislación", "Práctica Profesionalizante III (Integradora)"]
      }
    ],
    featured: true,
    isOfficialVerified: false
  },
  {
    id: "analisis-sistemas",
    slug: "tecnicatura-superior-en-analisis-de-sistemas",
    name: "Tecnicatura Superior en Análisis de Sistemas",
    titleGranted: "Analista de Sistemas / Técnico/a Superior en Análisis de Sistemas",
    level: "Educación Superior Técnica Non Universitaria",
    duration: "3 Años (1.920 horas reloj)",
    modality: "Presencial",
    schedule: "Vespertino (18:00 a 22:15 hs)",
    shortDescription: "Capacitación avanzada en desarrollo de software, arquitectura de sistemas, bases de datos y gestión de proyectos tecnológicos aplicados.",
    fullDescription: "Orientada a formar técnicos capaces de modelar, diseñar e implementar soluciones informáticas integrales. Los graduados dominan metodologías ágiles, programación full-stack, ingeniería de requerimientos y administración de redes y bases de datos para impulsar la transformación digital regional.",
    professionalProfile: [
      "Diseño e implementación de arquitectura de aplicaciones empresariales.",
      "Modelado de bases de datos relacionales y no relacionales.",
      "Análisis de requerimientos y aseguramiento de calidad de software (QA).",
      "Administración y aseguramiento de sistemas de información."
    ],
    occupationalFields: [
      "Empresas desarrolladoras de software e integración tecnológica.",
      "Departamentos de IT en industrias, organismos públicos y pymes.",
      "Consultoría independiente en arquitectura de sistemas y datos.",
      "Emprendimientos de base tecnológica (Startups)."
    ],
    curriculumOverview: [
      {
        year: 1,
        subjects: ["Algoritmos y Estructura de Datos", "Sistemas Operativos", "Arquitectura de Computadoras", "Matemática Discreta", "Inglés Técnico I", "Práctica Profesionalizante I"]
      },
      {
        year: 2,
        subjects: ["Programación Orientada a Objetos", "Bases de Datos I", "Análisis de Sistemas", "Redes y Comunicaciones", "Práctica Profesionalizante II"]
      },
      {
        year: 3,
        subjects: ["Desarrollo Web Full-Stack", "Bases de Datos II", "Ingeniería de Software", "Seguridad de la Información", "Práctica Profesionalizante III (Proyecto Final)"]
      }
    ],
    featured: true,
    isOfficialVerified: false
  },
  {
    id: "mantenimiento-industrial",
    slug: "tecnicatura-superior-en-mantenimiento-industrial",
    name: "Tecnicatura Superior en Mantenimiento Industrial",
    titleGranted: "Técnico/a Superior en Mantenimiento Industrial",
    level: "Educación Superior Técnica Non Universitaria",
    duration: "3 Años (2.050 horas reloj)",
    modality: "Presencial",
    schedule: "Vespertino (18:00 a 22:15 hs)",
    shortDescription: "Formación especializada en electromecánica, automatización, hidráulica, neumática y planificación del mantenimiento predictivo.",
    fullDescription: "Preparación rigurosa para diagnosticar, operar y mantener equipos mecánicos, eléctricos y automatizados en parques industriales de alta exigencia operacional. Otorga sólidos conocimientos en PLC, instrumentación industrial y gestión eficiente de repuestos e insumos.",
    professionalProfile: [
      "Planificación y gestión de mantenimiento predictivo, preventivo y correctivo.",
      "Programación y diagnóstico de autómatas manipulables (PLC y SCADA).",
      "Monitoreo de equipos electromecánicos, oleohidráulicos y neumáticos.",
      "Gestión de calidad y lubricación técnica industrial."
    ],
    occupationalFields: [
      "Plantas siderúrgicas, petroquímicas, termoeléctricas y automotrices.",
      "Empresas de servicios de montaje e ingeniería de mantenimiento.",
      "Talleres de reparación técnica y calibración de instrumentos.",
      "Industria alimenticia y de procesamiento de insumos."
    ],
    curriculumOverview: [
      {
        year: 1,
        subjects: ["Electrotecnia", "Mecánica General", "Termodinámica Básica", "Dibujo Técnico Industrial", "Práctica Profesionalizante I"]
      },
      {
        year: 2,
        subjects: ["Hidráulica y Neumática", "Automatización Industrial (PLC)", "Sistemas Mecánicos", "Ensayos de Materiales", "Práctica Profesionalizante II"]
      },
      {
        year: 3,
        subjects: ["Mantenimiento Predictivo", "Gestión Integral de Mantenimiento", "Seguridad e Higiene Industrial", "Práctica Profesionalizante III"]
      }
    ],
    featured: true,
    isOfficialVerified: false
  },
  {
    id: "logistica",
    slug: "tecnicatura-superior-en-logistica",
    name: "Tecnicatura Superior en Logística",
    titleGranted: "Técnico/a Superior en Logística",
    level: "Educación Superior Técnica Non Universitaria",
    duration: "3 Años (1.980 horas reloj)",
    modality: "Presencial",
    schedule: "Vespertino (18:00 a 22:15 hs)",
    shortDescription: "Gestión estratégica de la cadena de suministro, almacenamiento, ruteo de transporte multimodal y distribución física.",
    fullDescription: "Especialización enfocada en coordinar operaciones logísticas en uno de los nodos portuarios y de transporte más importantes de Argentina. Aborda el ruteo de carga terrestre, fluvial y ferroviaria, control de inventarios, comercio exterior y trazabilidad mediante software informático especializado.",
    professionalProfile: [
      "Optimización de redes de distribución física e inventario.",
      "Gestión operativa de depósitos, centros de distribución y terminales marítimas.",
      "Implementación de software WMS (Warehouse Management System) y trazabilidad.",
      "Coordinación de transporte multimodal (camión, tren, barcaza)."
    ],
    occupationalFields: [
      "Centros logísticos, depósitos fiscales y puertos.",
      "Empresas de transporte de cargas generales y peligrosas.",
      "Departamentos de supply chain en hipermercados y distribuidoras.",
      "Operadores logísticos integrales."
    ],
    curriculumOverview: [
      {
        year: 1,
        subjects: ["Introducción a la Logística", "Matemática Operativa", "Economía Industrial", "Tecnología de la Información I", "Práctica Profesionalizante I"]
      },
      {
        year: 2,
        subjects: ["Gestión de Inventarios y Almacenes", "Transporte Multimodal", "Legislación Logística y Aduanera", "Práctica Profesionalizante II"]
      },
      {
        year: 3,
        subjects: ["Supply Chain Management (SCM)", "Costos y Tarifas Logísticas", "Logística Internacional", "Práctica Profesionalizante III"]
      }
    ],
    featured: false,
    isOfficialVerified: false
  }
];
