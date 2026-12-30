import type { Metadata } from "next";
import PrivacyView from "@/components/views/PrivacyView";
import { privacy } from "@/lib/privacy";

const c = privacy.en;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: { canonical: "/en/privacy", languages: { nl: "/privacy", en: "/en/privacy" } },
  openGraph: { title: `${c.title} · Saint Agency`, description: c.description, url: "/en/privacy" },
};

export default function Page() {
  return <PrivacyView lang="en" />;
}
