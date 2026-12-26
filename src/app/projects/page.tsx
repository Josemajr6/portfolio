import type { Metadata } from "next";
import ProjectsView from "@/components/pages/ProjectsView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: "Proyectos de desarrollo web y móvil",
  description:
    "Todos los proyectos de José Manuel Jiménez: aplicaciones full stack con Spring Boot y Angular, apps nativas para iOS, macOS y Android, y APIs REST.",
});

export default function Page() {
  return <ProjectsView />;
}
