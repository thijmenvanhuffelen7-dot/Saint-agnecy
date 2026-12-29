import SiteShell, { siteMetadata, siteViewport } from "@/components/SiteShell";
import "../globals.css";
import "../home.css";

export const metadata = siteMetadata("nl");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="nl">{children}</SiteShell>;
}
