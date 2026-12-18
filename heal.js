// 回復アイテム：作る・入れる・動かす・当てる・描く
const HEAL_AMOUNT = 2;
const HEAL_SIZE = 20;

let heals = [];

function createHeal(x, y) {
  return { x: x, y: y, baseY: y, w: HEAL_SIZE, h: HEAL_SIZE, alive: true, t: 0 };
}

function resetHeals() {
  heals = [
    createHeal(440, floor.y - 60),
    createHeal(920, floor.y - 90),
  ];
}

function updateHeals(dt) {
  for (const h of heals) {
    h.t += dt * 4;
    h.y = h.baseY + Math.sin(h.t) * 4;
  }
}

function collideWithHeals() {
  for (const h of heals) {
    if (h.alive && aabb(player, h)) {
      h.alive = false;
      player.hp = Math.min(MAX_HP, player.hp + HEAL_AMOUNT);
    }
  }
  heals = heals.filter((h) => h.alive);
}

function drawHeals() {
  for (const h of heals) {
    if (!h.alive) continue;
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.fillStyle = "#0b1020";
    ctx.fillRect(h.x + 8, h.y + 4, 4, 12);
    ctx.fillRect(h.x + 4, h.y + 8, 12, 4);
  }
}