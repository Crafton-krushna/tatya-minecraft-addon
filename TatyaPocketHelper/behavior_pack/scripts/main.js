import { world, system } from "@minecraft/server";

const DEATH_KEY = "tatya:last_death";

// Save where a player died.
world.afterEvents.entityDie.subscribe((event) => {
  const entity = event.deadEntity;
  if (entity.typeId !== "minecraft:player") return;
  const { x, y, z } = entity.location;
  entity.setDynamicProperty(
    DEATH_KEY,
    JSON.stringify({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z), dim: entity.dimension.id })
  );
});

// Pick an arrow based on the angle between where the player looks and the death spot.
function arrowFor(player, target) {
  const dx = target.x - player.location.x;
  const dz = target.z - player.location.z;
  const targetAngle = (Math.atan2(-dx, dz) * 180) / Math.PI; // Minecraft yaw convention
  let diff = targetAngle - player.getRotation().y;
  diff = ((diff + 540) % 360) - 180; // normalise to -180..180
  const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];
  const index = Math.round(diff / 45);
  return arrows[((index % 8) + 8) % 8];
}

// Using the compass shows direction + distance.
world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack.typeId !== "tatya:compass") return;
  const player = event.source;
  const raw = player.getDynamicProperty(DEATH_KEY);
  if (!raw) {
    player.sendMessage("§eTatya: You haven't died yet. Stay safe!");
    return;
  }
  const spot = JSON.parse(raw);
  if (spot.dim !== player.dimension.id) {
    player.sendMessage(`§eTatya: You died in another dimension (${spot.dim.replace("minecraft:", "")}).`);
    return;
  }
  const dx = spot.x - player.location.x;
  const dz = spot.z - player.location.z;
  const distance = Math.round(Math.sqrt(dx * dx + dz * dz));
  player.onScreenDisplay.setActionBar(
    `§aTatya's Compass ${arrowFor(player, spot)}  ${distance} blocks  (${spot.x}, ${spot.y}, ${spot.z})`
  );
});

// /tatya-style helpers via chat: type "!tatya tips".
const TIPS = [
  "Place a bed early so you don't lose progress on death.",
  "Wood tools first, then stone. Don't skip the furnace.",
  "Never dig straight down. Stairs are safer.",
  "Carry a few torches and some food at all times.",
  "Use Tatya's Compass after dying to find your items quickly.",
];

// chatSend may need the "Beta APIs" experiment depending on game version,
// so it is guarded: if it is missing, the compass still works.
if (world.afterEvents.chatSend) {
  world.afterEvents.chatSend.subscribe((event) => {
    const msg = event.message.trim().toLowerCase();
    if (msg !== "!tatya tips") return;
    const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
    system.run(() => event.sender.sendMessage(`§bTatya tip: §f${tip}`));
  });
}
