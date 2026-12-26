import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/pages/ProjectDetailView";
import { projectsDataES } from "@/data/project";
import { jsonLdScript, projectJsonLd, projectMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

// Solo existen las fichas de la lista: cualquier otra dirección devuelve un 404 de verdad
export const dynamicParams = false;

export function generateStaticParams() {
  // nexus-app tiene su propia página
  return projectsDataES.filter((p) => p.slug !== "nexus-app").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsDataES.find((p) => p.slug === slug);
  return project ? projectMetadata(project) : {};
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsDataES.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(projectJsonLd(project))} />
      <ProjectDetailView slug={slug} />
    </>
  );
}
