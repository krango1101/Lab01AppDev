const plants = [
  { name: "Monstera", moisture: 25 },
  { name: "Snake Plant", moisture: 55 },
  { name: "Basil", moisture: 20 },
  { name: "Pothos", moisture: 48 },
  { name: "Aloe Vera", moisture: 35 },
];

// What are the readings?
console.log(plants.map((p) => `${p.name}: ${p.moisture}%`));

// Which plants need attention (below 30%)?
console.log(plants.filter((p) => p.moisture < 30).map((p) => p.name));

// What is the average moisture?
const total = plants.reduce((sum, p) => sum + p.moisture, 0);
console.log(`Average moisture: ${(total / plants.length).toFixed(1)}%`);
