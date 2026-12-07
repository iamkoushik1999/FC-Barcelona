import type { Transfer } from "@/types";

export const transferWindow = {
  name: "Summer 2026",
  /** Reported totals — treat as approximate. */
  spent: "≈ €174m",
  received: "≈ €104m",
  operations: 24,
};

export const arrivals: Transfer[] = [
  {
    player: "Anthony Gordon",
    position: "Winger",
    club: "Newcastle United",
    type: "Permanent",
    fee: "≈ €80m",
    date: "2026-07",
    note: "The headline signing — direct, tireless, made for Flick's press.",
  },
  {
    player: "Rodri",
    position: "Defensive midfielder",
    club: "Manchester City",
    type: "Permanent",
    fee: "≈ €60m",
    date: "2026-07",
    note: "A Ballon d'Or winner to anchor the midfield.",
  },
  {
    player: "Karim Adeyemi",
    position: "Forward",
    club: "Borussia Dortmund",
    type: "Permanent",
    fee: "≈ €22m",
    date: "2026-07",
  },
  {
    player: "Gabriel Jesus",
    position: "Centre-forward",
    club: "Arsenal",
    type: "Permanent",
    date: "2026-08",
    note: "Inherits the No. 9 shirt.",
  },
  {
    player: "Dominik Livaković",
    position: "Goalkeeper",
    club: "—",
    type: "Permanent",
    date: "2026-08",
  },
  {
    player: "Brian Fariñas",
    position: "Centre-back",
    club: "Barça Atlètic",
    type: "Promoted",
    date: "2026-08",
  },
  {
    player: "Xavi Espart",
    position: "Right-back",
    club: "Barça Atlètic",
    type: "Promoted",
    date: "2026-08",
  },
];

export const departures: Transfer[] = [
  {
    player: "Ferran Torres",
    position: "Forward",
    club: "Paris Saint-Germain",
    type: "Permanent",
    fee: "≈ €50m",
    date: "2026-07",
    note: "Freed up the No. 7 for Fermín.",
  },
  {
    player: "Robert Lewandowski",
    position: "Centre-forward",
    club: "—",
    type: "End of contract",
    date: "2026-06",
    note: "100+ goals in blaugrana. Gràcies, Lewy.",
  },
  {
    player: "Marc-André ter Stegen",
    position: "Goalkeeper",
    club: "—",
    type: "Permanent",
    date: "2026-07",
    note: "Over a decade between the posts. A club legend.",
  },
  {
    player: "Ronald Araújo",
    position: "Centre-back",
    club: "—",
    type: "Permanent",
    date: "2026-07",
  },
  {
    player: "Ansu Fati",
    position: "Forward",
    club: "—",
    type: "Permanent",
    date: "2026-07",
  },
  {
    player: "Ander Astralaga",
    position: "Goalkeeper",
    club: "—",
    type: "Free",
    date: "2026-07",
  },
  {
    player: "Héctor Fort",
    position: "Right-back",
    club: "—",
    type: "Permanent",
    date: "2026-07",
  },
];
