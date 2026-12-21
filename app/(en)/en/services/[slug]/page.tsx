import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "@/components/views/ServiceView";
import { servicePath, slugId, urlSlug } from "@/lib/i18n";
import { allServices, getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: urlSlug("en", s.slug) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService(slugId("en", (await params).slug));
  if (!s) return {};
  const x = s["en"];
  const url = servicePath("en", s.slug);
  return {
    title: x.title,
    description: x.short,
    alternates: { canonical: url, languages: { nl: servicePath("nl", s.slug), en: servicePath("en", s.slug) } },
    openGraph: { title: `${x.title} · Saint Agency`, description: x.short, url },
  };
}

export default async function Page({ params }: Props) {
  const s = getService(slugId("en", (await params).slug));
  if (!s) notFound();
  return <ServiceView lang="en" service={s} />;
}
