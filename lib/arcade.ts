export const pillars = [
  { id: "logic", name: "Logic", color: "#A889FF", detail: "Find the rule, compare patterns, and reason through each challenge." },
  { id: "calculation", name: "Calculation", color: "#F8BA65", detail: "Work with numbers, operators, and elapsed time under a timer." },
  { id: "spatial", name: "Spatial", color: "#70A5FF", detail: "Read shapes, structures, and visual measurements." },
  { id: "memory", name: "Memory & Focus", color: "#71EFC8", detail: "Hold details in mind and focus on the cue that matters." },
] as const;

export type Pillar = typeof pillars[number]["id"];

export const burstModes = [
  { name: "Sprint", seconds: 15, detail: "A quick round when you have a few seconds.", color: "#FF5B6F" },
  { name: "Flow", seconds: 20, detail: "A little more time to settle into the challenge.", color: "#6AA5FF" },
  { name: "Max", seconds: 30, detail: "The longest timed burst of the three.", color: "#38E2AD" },
] as const;

export type GameScreen = { file: string; label: string; alt: string };
export type ArcadeGame = {
  name: string;
  pillar: Pillar;
  label: string;
  color: string;
  caption: string;
  screens: readonly GameScreen[];
};

export const games = [
  {
    name: "Tactile Scales", pillar: "logic", label: "Logic", color: "#A889FF",
    caption: "Compare the balances and choose the shape with the greatest weight.",
    screens: [{ file: "B8_Logic_Tactile_Scales.webp", label: "Gameplay", alt: "Brain8 Tactile Scales puzzle with balance scales and four shape choices." }],
  },
  {
    name: "Operator Pop", pillar: "calculation", label: "Calculation", color: "#F8BA65",
    caption: "Choose the missing operator to complete the equation.",
    screens: [{ file: "B8_Calc_Operator_Pop.webp", label: "Gameplay", alt: "Brain8 Operator Pop arithmetic puzzle with a missing operator and answer choices." }],
  },
  {
    name: "3D Cube Stack", pillar: "spatial", label: "Spatial", color: "#70A5FF",
    caption: "Count the cubes in the isometric stack.",
    screens: [{ file: "B8_Spatial_3D_Cube_Stack.webp", label: "Gameplay", alt: "Brain8 3D Cube Stack puzzle with an isometric block stack and number choices." }],
  },
  {
    name: "Stroop Drops", pillar: "memory", label: "Memory & Focus", color: "#71EFC8",
    caption: "Choose the drop’s color while ignoring the word printed inside it.",
    screens: [{ file: "B8_Memory_Stroop_Drops.webp", label: "Gameplay", alt: "Brain8 Stroop Drops puzzle with a green drop labeled YELLOW and color choices." }],
  },
  {
    name: "Symbol Match", pillar: "logic", label: "Logic", color: "#A889FF",
    caption: "Find and select the symbol that exactly matches the target.",
    screens: [{ file: "B8_Logic_Symbol_Match.webp", label: "Gameplay", alt: "Brain8 Symbol Match puzzle with a target geometric symbol and four answers." }],
  },
  {
    name: "Time Difference", pillar: "calculation", label: "Calculation", color: "#F8BA65",
    caption: "Work out the elapsed time between two digital clock readings.",
    screens: [{ file: "B8_Calc_Time_Difference.webp", label: "Gameplay", alt: "Brain8 Time Difference puzzle with two digital clocks and elapsed-time choices." }],
  },
  {
    name: "Analog PSI Gauge", pillar: "spatial", label: "Spatial", color: "#70A5FF",
    caption: "Choose the gauge whose reading falls in the green safe zone.",
    screens: [{ file: "B8_Spatial_Analog_PSI_Gauge.webp", label: "Gameplay", alt: "Brain8 Analog PSI Gauge puzzle with three pressure gauges and green safe zones." }],
  },
  {
    name: "Order Recall", pillar: "memory", label: "Memory & Focus", color: "#71EFC8",
    caption: "Study the numbered tiles, then recall their order after they are covered.",
    screens: [
      { file: "B8_Memory_Order_Recall_Reveal.webp", label: "Memorize", alt: "Brain8 Order Recall memorization phase with four numbered tiles visible on a grid." },
      { file: "B8_Memory_Order_Recall.webp", label: "Recall", alt: "Brain8 Order Recall response phase with covered tiles and an order control." },
    ],
  },
] as const satisfies readonly ArcadeGame[];

export function gamePreviews(filter: Pillar | "all"): readonly ArcadeGame[] {
  return filter === "all" ? games : games.filter((game) => game.pillar === filter);
}
