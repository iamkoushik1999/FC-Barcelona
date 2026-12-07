import type { Metadata } from "next";
import Link from "next/link";
import { primaryBtn, SECTION_LINKS, StatusPage } from "@/components/ui/StatusPage";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <StatusPage
      eyebrow="Fora de joc · 404"
      size="digits"
      title={
        <>
          4<span className="text-grana">0</span>4
        </>
      }
      actions={
        <Link href="/" className={primaryBtn}>
          Back to the Camp Nou
        </Link>
      }
      links={SECTION_LINKS}
    >
      Offside. The page you were looking for has been flagged, and VAR couldn&apos;t find it either.
      The link may be old, or the address may have a typo.
    </StatusPage>
  );
}
