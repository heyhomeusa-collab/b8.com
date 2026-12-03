export const pillars = [
  { id: "logic", name: "Logic", color: "#A889FF", detail: "Find the rule, read the pattern, and complete the symmetry." },
  { id: "calculation", name: "Calculation", color: "#F8BA65", detail: "Make quick decisions with numbers and solve mental arithmetic under time pressure." },
  { id: "spatial", name: "Spatial", color: "#70A5FF", detail: "Work with shapes, positions, and structures you can see in three dimensions." },
  { id: "memory", name: "Memory", color: "#71EFC8", detail: "Observe what flashes, hold it in mind, and recall it when the board clears." },
] as const;

export type Pillar = typeof pillars[number]["id"];

export const burstModes = [
  { name: "Sprint", seconds: 15, detail: "A quick round when you have a few seconds.", color: "#FF5B6F" },
  { name: "Flow", seconds: 20, detail: "A little more time to settle into the challenge.", color: "#6AA5FF" },
  { name: "Max", seconds: 30, detail: "The longest timed burst of the three.", color: "#38E2AD" },
] as const;

export const games = [
  { name: "Ranked Gauntlet", file: "IMG_5349-gallery.webp", pillar: null, label: "Cross-pillar ranked mode", caption: "Play across all four pillars in the ranked Cognitive Gauntlet." },
  { name: "3D Cube Stack", file: "IMG_5384-gallery.webp", pillar: "spatial", label: "Spatial", caption: "Count the cubes in the structure, including the ones hidden underneath." },
  { name: "Matrix Pulse", file: "IMG_5385-gallery.webp", pillar: "memory", label: "Memory", caption: "Remember the tiles that flash on a 4×4 grid, then tap them back from memory." },
  { name: "Symmetry Pegs", file: "IMG_4887-gallery.webp", pillar: "logic", label: "Logic", caption: "Find the mirror positions and place the missing pegs." },
  { name: "Focus Count", file: "IMG_5383-gallery.webp", pillar: "spatial", label: "Spatial", caption: "Scan the board for matching shapes and choose a 15-, 20-, or 30-second round." },
] as const;

export type ArcadeGame = typeof games[number];

export function gamePreviews(filter: Pillar | "all"): readonly ArcadeGame[] {
  return filter === "all" ? games : games.filter((game) => game.pillar === filter);
}
