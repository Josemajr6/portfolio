import type { Metadata } from "next";
import { CONTACT } from "@/data/contact";
import type { Project } from "@/data/project";

// Dominio público de la web. Es el único sitio donde hay que cambiarlo:
// canonical, sitemap, robots, Open Graph y datos estructurados salen de aquí.
export const SITE_URL = "https://josemajr6.is-a.dev";
export const SITE_NAME = "José Manuel Jiménez";
export const HOME_TITLE = "José Manuel Jiménez | Desarrollador Full Stack en Sevilla";

// Google corta la descripción hacia los 155-160 caracteres
export const HOME_DESCRIPTION =
  "Portfolio de José Manuel Jiménez (josemajr6), desarrollador full stack en Sevilla: proyectos con Spring Boot, Angular, Laravel y apps móviles.";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "José Manuel Jiménez, desarrollador full stack en Sevilla",
};

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
  /** El título ya incluye el nombre: no se le añade la plantilla del layout */
  absoluteTitle?: boolean;
  image?: { url: string; alt: string };
};

// openGraph y twitter de una página sustituyen enteros a los del layout,
// así que cada página los declara completos
export function pageMetadata({ path, title, description, absoluteTitle, image }: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [image ?? OG_IMAGE];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "es_ES",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

function truncate(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.–—]+$/, "")}…`;
}

export const projectPath = (slug: string) => `/projects/${slug}`;

export function projectMetadata(project: Project): Metadata {
  return pageMetadata({
    path: projectPath(project.slug),
    title: `${project.title}: ${project.tech.slice(0, 3).join(", ")}`,
    description: truncate(project.description),
    image: { url: project.mainImage, alt: `Portada de ${project.title}` },
  });
}

const PERSON_ID = `${SITE_URL}/#person`;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "josemajr6",
      inLanguage: "es",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: HOME_TITLE,
      inLanguage: "es",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "José Manuel Jiménez Rodríguez",
      alternateName: ["José Manuel Jiménez", "josemajr6"],
      url: SITE_URL,
      image: `${SITE_URL}/avatar.webp`,
      jobTitle: "Desarrollador Full Stack",
      sameAs: [CONTACT.github, CONTACT.linkedin],
      alumniOf: [
        { "@type": "EducationalOrganization", name: "IES Francisco Rodríguez Marín" },
        { "@type": "EducationalOrganization", name: "IES La Campiña" },
      ],
      address: { "@type": "PostalAddress", addressLocality: "Sevilla", addressCountry: "ES" },
      knowsAbout: ["Spring Boot", "Angular", "Laravel", "PostgreSQL", "Java", "TypeScript", "WordPress", "Flutter"],
    },
  ],
};

export function projectJsonLd(project: Project) {
  const url = `${SITE_URL}${projectPath(project.slug)}`;
  const links = [project.demoUrl, project.githubUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        url,
        name: project.title,
        description: project.description,
        image: `${SITE_URL}${project.mainImage}`,
        inLanguage: "es",
        keywords: project.tech.join(", "),
        contributor: { "@type": "Person", "@id": PERSON_ID, name: "José Manuel Jiménez Rodríguez", url: SITE_URL },
        ...(links.length > 0 && { sameAs: links }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

// Escapa "<" para que ningún texto pueda cerrar la etiqueta <script>
export const jsonLdScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
