# Portal Web Institucional — ISFT N.º 195 (MVP)

**Instituto Superior de Formación Técnica N.º 195**  
*Lima, Partido de Zárate, Provincia de Buenos Aires, Argentina*  
**CUE:** 0622098  
**Dominio Planificado:** `isft195.edu.ar`

---

## 1. Descripción del Proyecto

Este repositorio contiene la **versión preliminar MVP (Producto Mínimo Viable)** del Portal Web Institucional del **ISFT N.º 195**. La plataforma brinda acceso público, accesible e inclusivo a la información institucional, oferta académica, criterios de ingreso, actividades de vinculación tecnológica y noticias de la institución.

El sitio ha sido diseñado con los más altos estándares de calidad visual, jerarquía tipográfica, accesibilidad (WCAG 2.2 AA) y SEO para representar a la institución con la seriedad y jerarquía de los principales institutos y universidades de educación superior del país.

---

## 2. Alcance y Límites del MVP

### INCLUIDO EN EL MVP (Portal Público)
- **Portal Institucional Completo:** Página principal (Home), Presentación Institucional, Oferta Académica, Ingreso, Estudiantes, Docentes, Vinculación Tecnológica, Noticias, Contacto y Página 404 personalizada.
- **Vistas Detalladas:** Plantillas para el detalle de cada Tecnicatura Superior (`/oferta-academica/[slug]`) y artículo periodístico (`/noticias/[slug]`).
- **Despliegue Estático y GitHub Pages:** Configurado con `output: 'export'` para generación 100% estática (HTML/CSS/JS) sin dependencia de un servidor Node.js en tiempo de ejecución.
- **Flujo de Integración Continua (CI/CD):** Workflow de GitHub Actions (`.github/workflows/deploy.yml`) para despliegue automático en GitHub Pages en cada push a `main`.
- **Identidad Visual Provisoria:** Integración del escudo institucional oficial provisorio ("ISFT N°195 LIMA BS.AS") y paleta de colores institucional (`#0A2540`).
- **Fotografía de Alta Calidad:** Recursos visuales de laboratorio, talleres e ingeniería con registro de licencias en `IMAGE-LICENSES.md`.
- **SEO & Accesibilidad:** Metadata dinámica, OpenGraph, JSON-LD (`EducationalOrganization`), mapa del sitio (`sitemap.xml`) y `robots.txt`.

### NO INCLUIDO EN ESTA FASE (Fuera del Alcance MVP)
- Inicio de sesión / Cuentas de estudiantes o docentes.
- Correo institucional (Google Workspace / Microsoft 365).
- Campus Virtual / Moodle / LMS.
- Base de datos de alumnos o autogestión SIU.
- Trámites o cobros en línea.
- Administración de DNS o servidores de correo.

---

## 3. Tecnologías Utilizadas

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Static HTML Export)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) (Strict type-checking)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Tipografía:** `Geist` via `next/font/google`
- **Generación de Contenido SEO:** Metadata API, `sitemap.ts`, `robots.ts`, Schema.org

---

## 4. Requisitos e Instalación

### Requisitos Previos
- **Node.js:** v18.17+ o superior (probado en Node v26.7.0 LTS)
- **Gestor de paquetes:** `npm` (v10+)

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/atdotslash/isft195.git
cd isft195

# Instalación de dependencias
npm install
```

### Comandos Principales

- **Servidor de Desarrollo:**
  ```bash
  npm run dev
  ```
  Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

- **Compilación Estática para GitHub Pages (`/out`):**
  ```bash
  npm run build
  ```
  Genera el sitio web 100% estático listo para cualquier servidor o CDN en el directorio `out/`.

- **Verificación de Linter:**
  ```bash
  npm run lint
  ```

- **Verificación de Tipos TypeScript:**
  ```bash
  npx tsc --noEmit
  ```

---

## 5. Despliegue en GitHub Pages

El proyecto incluye una configuración automatizada via GitHub Actions en `.github/workflows/deploy.yml`.

### Funcionamiento del Despliegue Automático
1. Cada `push` a la rama `main` activa el flujo de trabajo.
2. GitHub Actions instala las dependencias mediante `npm ci`.
3. Ejecuta `npm run build` para exportar las páginas estáticas en el directorio `out/`.
4. Publica automáticamente el resultado en GitHub Pages.

---

## 6. Estructura de Archivos del Proyecto

```
isft195/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Workflow de despliegue automático a GitHub Pages
├── public/
│   ├── images/
│   │   ├── isft195-shield.png          # Escudo oficial provisorio
│   │   ├── hero-campus-placeholder.jpg  # Imagen de hero campus
│   │   ├── lab-placeholder.jpg          # Foto de laboratorio técnico
│   │   ├── workshop-placeholder.jpg     # Foto de taller industrial
│   │   ├── students-workshop-placeholder.jpg
│   │   └── robotics-placeholder.jpg
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Layout global con Header, Footer y JSON-LD
│   │   ├── page.tsx                     # Página principal (Home)
│   │   ├── institucional/page.tsx       # Misión, Visión, Valores, Autoridades
│   │   ├── oferta-academica/
│   │   │   ├── page.tsx                 # Catálogo de carreras
│   │   │   └── [slug]/page.tsx          # Vista detallada por carrera
│   │   ├── ingreso/page.tsx             # Requisitos, Pasos, FAQs
│   │   ├── estudiantes/page.tsx         # Calendario y servicios futuros
│   │   ├── docentes/page.tsx            # Normativa e información docente
│   │   ├── vinculacion/page.tsx         # Prácticas e industria regional
│   │   ├── noticias/
│   │   │   ├── page.tsx                 # Índice de novedades
│   │   │   └── [slug]/page.tsx          # Detalle del artículo
│   │   ├── contacto/page.tsx            # Datos institucionales y mapa
│   │   ├── sitemap.ts                   # Sitemap dinámico XML
│   │   ├── robots.ts                    # Generador de robots.txt
│   │   ├── not-found.tsx                # Página 404 personalizada
│   │   └── error.tsx                    # Límite de errores en español
│   ├── components/
│   │   ├── layout/ (Header, Footer, MobileNav)
│   │   ├── ui/ (Button, Badge, Container, Card)
│   │   └── sections/ (Hero, CareerCard, NewsCard, StatsStrip, ContactPanel, FAQAccordion)
│   ├── data/
│   │   ├── careers.ts                   # Datos de carreras técnicas
│   │   ├── news.ts                      # Noticias institucionales
│   │   └── site-content.ts              # Textos estructurados
│   └── lib/
│       └── site-config.ts               # Configuración global e institucional
├── IMAGE-LICENSES.md                    # Registro de licencias de imágenes
├── README.md                            # Guía del proyecto
└── package.json
```

---

## 7. Guía para la Actualización de Datos Institucionales

Toda la información del sitio se encuentra desacoplada de la interfaz gráfica dentro de archivos de datos centralizados:

1. **Datos Globales e Institucionales:**  
   Editar `src/lib/site-config.ts` para modificar la dirección, horarios, CUE o dominio oficial.
2. **Oferta Académica:**  
   Editar `src/data/careers.ts` para agregar, modificar o marcar como verificadas las carreras del instituto.
3. **Noticias e Informes:**  
   Editar `src/data/news.ts` para agregar nuevas publicaciones o comunicados.
4. **Textos Institucionales y Preguntas Frecuentes:**  
   Editar `src/data/site-content.ts`.

---

## 8. Reemplazo de Imágenes y Logotipo

Para actualizar las imágenes por las fotografías oficiales del campus y autoridades:
1. Reemplazar los archivos correspondientes en `public/images/` manteniendo la misma denominación.
2. O modificar las rutas en `src/lib/site-config.ts`.
3. Consultar `IMAGE-LICENSES.md` para más información.
