import type { Metadata } from "next";
import ServicesView from "@/components/views/ServicesView";
import { t } from "@/lib/content";

const m = t("en").meta;

export const metadata: Metadata = {
  title: m.servicesTitle,
  description: m.servicesDescription,
  alternates: { canonical: "/en/services", languages: { nl: "/diensten", en: "/en/services" } },
  openGraph: { title: `${m.servicesTitle} · Saint Agency`, description: m.servicesDescription, url: "/en/services" },
};

export default function Page() {
  return <ServicesView lang="en" />;
}
