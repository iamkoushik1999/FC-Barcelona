import Link from "next/link";
import { primaryBtn, secondaryBtn, StatusPage } from "@/components/ui/StatusPage";
import { seasonLabel } from "@/lib/config";

export default function NotFound() {
  return (
    <>
      <title>Match not found · Blaugrana</title>
      <StatusPage
        eyebrow="Partit no trobat"
        title="No match here"
        actions={
          <>
            <Link href="/fixtures/" className={primaryBtn}>
              See all fixtures
            </Link>
            <Link href="/history/" className={secondaryBtn}>
              Past seasons
            </Link>
          </>
        }
      >
        We couldn&apos;t find that match. Match pages cover the {seasonLabel()} season only. Older
        results live in the season-by-season history.
      </StatusPage>
    </>
  );
}
