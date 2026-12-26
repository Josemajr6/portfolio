import type { MetadataRoute } from "next";
import { projectsDataES } from "@/data/project";
import { SITE_URL, projectPath } from "@/lib/seo";

// Solo páginas reales: Google ignora las direcciones con #
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/projects` },
    ...projectsDataES.map((project) => ({
      url: `${SITE_URL}${projectPath(project.slug)}`,
      images: [`${SITE_URL}${project.mainImage}`],
    })),
  ];
}
