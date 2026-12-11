// エフェクト（火花）：作る・入れる・動かす・描く

const EFFECTS = {
   sparks: true,      // 火花を出すかどうか
};

const SPARK_COUNT = 14;  // [火花]
const SPARK_LIFE = 0.4;  // [火花]

// ② 入れる
let sparks = [];    // [火花]

// 最初の値（★ main.js の resetGame から呼ばれる）
function resetEffects() {
  sparks = [];
}

// ① 作る：指定した場所（x, y）から火花を散らす
function addSparks(x, y) {
  for (let i = 0; i < SPARK_COUNT; i++) {
    sparks.push({
      x: x,
      y: y,
      vx: (Math.random() * 2 - 1) * 260, // 左右にばらばら
      vy: -60 - Math.random() * 300,    // 上へばらばら
      life: SPARK_LIFE,
     });
  }
}

// ③ 動かす（★ main.js の update から呼ばれる）
function updateEffects(dt) {
  if (!EFFECTS.sparks) {
    sparks = [];
    return;
  }
  for (const s of sparks) {
    s.vy += GRAVITY * 0.5 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.life -= dt;
  }
  sparks = sparks.filter((s) => s.life > 0);
}

// ④ 描く（★ main.js の draw から呼ばれる）
function drawEffects() {
if (!EFFECTS.sparks) {
    return;
  }
  ctx.fillStyle = "#FFD166";
  for (const s of sparks) {
    ctx.globalAlpha = s.life / SPARK_LIFE;
    ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
  }
  ctx.globalAlpha = 1;
}