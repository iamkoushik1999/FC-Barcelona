import type { Metadata } from "next";
import { SquadGrid } from "@/components/squad/SquadGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { seasonLabel } from "@/lib/config";
import { getSquad } from "@/lib/football-data";

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return {
    title: `First-team squad ${seasonLabel()}`,
    description: `Every player in FC Barcelona's ${seasonLabel()} first-team squad — shirt numbers, positions, nationalities and profiles.`,
    alternates: { canonical: "/squad/" },
  };
}

export default async function SquadPage() {
  const { players, coach, source } = await getSquad();
  const nations = new Set(players.map((p) => p.nationality).filter(Boolean)).size;
  const academy = players.filter((p) => p.fromAcademy).length;

  return (
    <>
      <PageHero
        eyebrow={`Primer equip ${seasonLabel()}`}
        title="The squad"
        catalan="Plantilla"
        intro={`${players.length} players, ${nations} nationalities, ${academy} from La Masia. Coached by ${coach.name}.`}
      >
        {source === "fallback" && (
          <p className="text-mist/80 mt-6 font-mono text-[0.62rem] tracking-widest uppercase">
            Squad list from our records — live squad data needs a higher API plan
          </p>
        )}
      </PageHero>
      <Container className="pt-12">
        <SquadGrid players={players} />
      </Container>
    </>
  );
}
