
const menu = [
  { name: "Chicken Adobo", price: 95, category: "meal", sold: 24 },
  { name: "Pork Sisig", price: 110, category: "meal", sold: 18 },
  { name: "Pancit Canton", price: 60, category: "snack", sold: 30 },
  { name: "Turon", price: 20, category: "snack", sold: 45 },
  { name: "Iced Tea", price: 25, category: "drink", sold: 52 },
];

// Q1 (map): What are the items and their prices?
console.log(menu.map((i) => `${i.name} - PHP ${i.price}`));

// Q2 (filter): Which items cost 60 pesos or less?
console.log(menu.filter((i) => i.price <= 60).map((i) => i.name));

// Q3 (reduce): How much were the total sales?
const sales = menu.reduce((sum, i) => sum + i.price * i.sold, 0);
console.log(`Total sales: PHP ${sales}`);
