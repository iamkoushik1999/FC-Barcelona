import type { Metadata } from "next";
import { SquadGrid } from "@/components/squad/SquadGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { coach, players } from "@/data/players";

export const metadata: Metadata = {
  title: "First-team squad 2026/27",
  description:
    "Every player in FC Barcelona's 2026/27 first-team squad — shirt numbers, positions, nationalities and profiles.",
  alternates: { canonical: "/squad/" },
};

export default function SquadPage() {
  const nations = new Set(players.map((p) => p.nationality)).size;
  const academy = players.filter((p) => p.fromAcademy).length;
  return (
    <>
      <PageHero
        eyebrow="Primer equip 2026/27"
        title="The squad"
        catalan="Plantilla"
        intro={`${players.length} players, ${nations} nationalities, ${academy} from La Masia. Coached by ${coach.name}.`}
      />
      <Container className="pt-12">
        <SquadGrid />
      </Container>
    </>
  );
}
