import type { Metadata } from "next";
import ServicesView from "@/components/views/ServicesView";
import { t } from "@/lib/content";

const m = t("nl").meta;

export const metadata: Metadata = {
  title: m.servicesTitle,
  description: m.servicesDescription,
  alternates: { canonical: "/diensten", languages: { nl: "/diensten", en: "/en/services" } },
  openGraph: { title: `${m.servicesTitle} · Saint Agency`, description: m.servicesDescription, url: "/diensten" },
};

export default function Page() {
  return <ServicesView lang="nl" />;
}
