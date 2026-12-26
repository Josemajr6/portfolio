import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { HOME_DESCRIPTION, HOME_TITLE, jsonLdScript, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  absoluteTitle: true,
  description: HOME_DESCRIPTION,
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(personJsonLd)} />
      <HomeView />
    </>
  );
}
