
import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 5, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
  { name: "Pothos", daysSinceWater: 3, every: 7 },
];

// sort a copy so the original array stays unchanged
const sorted = [...plants].sort((a, b) => daysLeft(a) - daysLeft(b));
const soonest = daysLeft(sorted[0]);
const next = plants.find((p) => daysLeft(p) === soonest);

console.log(`Water next: ${next.name} (${soonest} day(s) left)`);
