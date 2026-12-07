import type { Article } from "@/types";

export const articles: Article[] = [
  {
    slug: "city-at-camp-nou-preview",
    title: "City under the lights: everything on the line at the Camp Nou",
    excerpt:
      "Matchday six of the league phase brings Manchester City to Barcelona. Rodri faces his old club, and a top-eight finish is within touching distance.",
    date: "2026-12-07",
    category: "Match",
    readingTime: 4,
    cover: "night",
    body: [
      "There are Champions League nights, and there are Champions League nights at the Camp Nou in December. Tuesday's visit of Manchester City is very much the second kind.",
      "The storyline writes itself. Rodri, signed from City in the summer, walks out against the club where he became the best holding midfielder on the planet. Expect a big reception from the home end and a tactical chess match in the middle of the pitch — Flick's high line against a City side that loves to play through the lines.",
      "Form is on Barça's side. The league run since August has been ridiculous, and the front three are scoring for fun. The question, as always against elite opposition, is what happens when the press is bypassed. Cubarsí and Koundé have handled pace well this season; they'll need to again.",
      "A win would put Barça in a commanding position for a top-eight finish and a direct route to the last 16. Kick-off is 21:00 CET. Força Barça.",
    ],
  },
  {
    slug: "demanding-december",
    title: "Three competitions, one month: Barça's December run-in",
    excerpt:
      "Celta, Manchester City, Málaga and Real Sociedad — a busy December closes out 2026. Here's how the month shapes up.",
    date: "2026-12-01",
    category: "Club",
    readingTime: 3,
    cover: "pitch",
    body: [
      "December is never quiet, and this one is no exception. Celta de Vigo visit the Camp Nou on the 6th, Manchester City follow two days later in the Champions League, then it's a trip south to La Rosaleda to face Málaga before Real Sociedad close out the calendar year at home on the 20th.",
      "Rotation will matter. Flick has a deeper squad than at any point in his tenure — Adeyemi, Gordon and Roony give real options out wide, and Bernal is back in the matchday squads after his long layoff.",
      "Four games, three of them at home. The aim is simple: go into the Christmas break still top of the table.",
    ],
  },
  {
    slug: "atletico-2-barca-win-metropolitano",
    title: "Statement in Madrid: Barça win at the Metropolitano",
    excerpt:
      "A 2–1 win away at second-placed Atlético opens up a five-point gap at the top of LaLiga.",
    date: "2026-11-10",
    category: "Match",
    readingTime: 5,
    cover: "stadium",
    body: [
      "Some wins are worth three points. This one felt like it was worth more. Going to the Metropolitano — top versus second — and coming away with a 2–1 victory is the kind of result that shapes a title race.",
      "Atlético did what Atlético do: compact, aggressive, waiting to spring. For long spells it was a grind. But the quality in this Barça side tells eventually, and when it did, it told twice.",
      "The win makes it 11 from 12 in the league: 33 points, 48 goals scored, just 13 conceded. The gap to Simeone's side is now five points.",
      "Still a long way to go. But it's hard not to enjoy this.",
    ],
  },
  {
    slug: "squad-numbers-2026-27",
    title: "Joan García takes the No. 1, Fermín the No. 7: 2026/27 numbers confirmed",
    excerpt:
      "The window has closed and the shirt numbers are official — with a few symbolic changes.",
    date: "2026-09-02",
    category: "Club",
    readingTime: 3,
    cover: "stripes",
    body: [
      "With the transfer window shut, the club has confirmed the first-team squad numbers for the season — and a few of them carry real weight.",
      "Joan García moves from 13 to the No. 1 following Ter Stegen's departure, with Szczęsny switching to 13. Fermín López takes the No. 7 that Ferran left behind when he joined PSG. Gabriel Jesus becomes the new No. 9.",
      "Two Barça Atlètic graduates are officially registered with LaLiga as first-team players: Brian Fariñas wears 4 and Xavi Espart 12.",
      "Unchanged at the sharp end: Lamine Yamal keeps the 10, Raphinha the 11, Roony the 19.",
    ],
  },
  {
    slug: "summer-window-recap-2026",
    title: "Gordon, Rodri and goodbye to Lewy: the summer window, reviewed",
    excerpt:
      "Twenty-four operations, around €174m in and €104m out. A look at a window that reshaped Flick's squad.",
    date: "2026-09-01",
    category: "Transfers",
    readingTime: 6,
    cover: "trophy",
    body: [
      "This was not a quiet summer. Barça went to market with a clear brief — add elite quality in midfield and out wide, and refresh the attack after Lewandowski — and mostly ticked the boxes.",
      "Anthony Gordon arrived from Newcastle as the biggest outlay. Rodri, perhaps the most significant signing in years, gives the midfield a level of control that will free Pedri to play further forward. Karim Adeyemi joined from Dortmund for a fee that already looks like a bargain, and Gabriel Jesus came in to lead the line.",
      "Going the other way: Lewandowski, whose contract ended after a remarkable spell; Ferran Torres to PSG; and, emotionally, Marc-André ter Stegen. Araújo and Ansu Fati also moved on.",
      "The open question at the close of the window was depth at centre-forward and centre-back. Three months in, the results have answered most of the doubters.",
    ],
  },
  {
    slug: "champions-again-2025-26",
    title: "Back-to-back: how Flick's Barça retained the title",
    excerpt:
      "A 2–0 Clásico win sealed LaLiga number 29. Looking back at a season of domestic dominance — and the one thing still missing.",
    date: "2026-06-01",
    category: "Analysis",
    readingTime: 7,
    cover: "trophy",
    body: [
      "LaLiga title number 29 was sealed in the most satisfying way possible: a 2–0 win over Real Madrid on 10 May. Back-to-back champions, with the Supercopa added after another final win over Madrid in January.",
      "This team scores in waves. Lamine Yamal took another huge step, Raphinha led from the front with the armband, and Pedri ran the show. The press under Flick remains the most aggressive in Europe.",
      "The one gap is Europe. A quarter-final exit to Atlético stung, and it's the reason the summer spending targeted experience at the base of midfield.",
      "Champions of Spain, again. Visca el Barça.",
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const latestArticles = (n = 3) =>
  [...articles].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, n);
