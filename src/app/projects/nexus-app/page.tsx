import type { Metadata } from "next";
import NexusAppView from "@/components/pages/NexusAppView";
import { projectsDataES } from "@/data/project";
import { jsonLdScript, projectJsonLd, projectMetadata } from "@/lib/seo";

const project = projectsDataES.find((p) => p.slug === "nexus-app")!;

export const metadata: Metadata = projectMetadata(project);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(projectJsonLd(project))} />
      <NexusAppView />
    </>
  );
}
