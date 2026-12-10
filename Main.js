
import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 5, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
];

plants.forEach((p) => console.log(`${p.name}: ${daysLeft(p)} day(s) left`));
