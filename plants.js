
const basePlants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 5, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
];

// destructuring
const { name, every } = basePlants[0];
console.log(`${name} needs water every ${every} days`);

// spread: add a fourth plant
const plants = [...basePlants, { name: "Pothos", daysSinceWater: 3, every: 7 }];

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log(names);
console.log(thirsty.map((p) => p.name));
console.log("Total days:", total);
