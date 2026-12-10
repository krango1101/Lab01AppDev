
export const daysLeft = (plant) =>
  Math.max(plant.every - plant.daysSinceWater, 0);
