import { PlayerNotFound } from "@/components/squad/PlayerNotFound";
import { getSquad } from "@/lib/football-data";

/** Unknown player slug: suggest the closest names from the current squad. */
export default async function NotFound() {
  // Never let the 404 itself fail — suggestions are a bonus.
  const players = await getSquad()
    .then((s) =>
      s.players.map(({ slug, name, number, position }) => ({ slug, name, number, position })),
    )
    .catch(() => []);
  return (
    <>
      <title>Player not found · Blaugrana</title>
      <PlayerNotFound players={players} />
    </>
  );
}
