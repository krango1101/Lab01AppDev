<<<<<<< HEAD

// ======================================
// 🌿 PLANT CARE DASHBOARD
// 👥 TEAM MONITORING SYSTEM (4 MEMBERS)
// ======================================

// Plant readings assigned to 4 members
const members = [
  {
    member: "Janna",
    plant: "Monstera",
    moisture: 22,
    icon: "🌿"
  },
  {
    member: "Sophia",
    plant: "Snake Plant",
    moisture: 15,
    icon: "🪴"
  },
  {
    member: "Narito",
    plant: "Pothos",
    moisture: 64,
    icon: "🍃"
  },
  {
    member: "Khalid",
    plant: "Peace Lily",
    moisture: 45,
    icon: "🌸"
  }
];

// Get plant status
function getStatus(moisture) {
  if (moisture > 30) {
    return "💧 NEEDS WATER";
  } else {
    return "✅ HEALTHY";
  }
}

// Get plants that need watering
function needsWater(list) {
  return list.filter((plant) => plant.moisture > 30);
}

// Display moisture progress bar
function progressBar(moisture) {
  const filled = Math.round(moisture / 5);
  const empty = 20 - filled;

  return "█".repeat(filled) + "░".repeat(empty);
}

// Display dashboard
function displayDashboard(list) {
  console.clear();

  console.log("");
  console.log("╔════════════════════════════════════════╗");
  console.log("║       🌱 PLANT CARE DASHBOARD          ║");
  console.log("║          TEAM MONITORING SYSTEM        ║");
  console.log("║              4 MEMBERS                 ║");
  console.log("╚════════════════════════════════════════╝");

  console.log("\n📊 PLANT MOISTURE MONITORING");
  console.log("------------------------------------------");

  list.forEach((plant) => {
    console.log("");
    console.log(`👤 ${plant.member}`);
    console.log(`${plant.icon} Plant: ${plant.plant}`);
    console.log(`💦 Moisture: ${plant.moisture}%`);
    console.log(`[${progressBar(plant.moisture)}]`);
    console.log(`📌 Status: ${getStatus(plant.moisture)}`);
    console.log("------------------------------------------");
  });

  // Watering reminders
  const thirstyPlants = needsWater(list);

  console.log("\n💧 WATERING REMINDERS");
  console.log("==========================================");

  if (thirstyPlants.length > 0) {
    thirstyPlants.forEach((plant) => {
      console.log(
        `⚠️ ${plant.member} - ${plant.plant} (${plant.moisture}%)`
      );
    });
  } else {
    console.log("✨ All plants are doing great!");
  }

  // Team summary
  const healthyPlants = list.filter(
    (plant) => plant.moisture <= 30
  );

  console.log("\n📈 TEAM SUMMARY");
  console.log("==========================================");
  console.log(`👥 Total Members: ${list.length}`);
  console.log(`🌱 Total Plants: ${list.length}`);
  console.log(`✅ Healthy Plants: ${healthyPlants.length}`);
  console.log(`💧 Need Watering: ${thirstyPlants.length}`);

  console.log("\n==========================================");
  console.log("       🌿 KEEP YOUR PLANTS HEALTHY!");
  console.log("==========================================");
}

// Run dashboard
displayDashboard(members);
=======
const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
>>>>>>> e7ae976 (update ko to)
