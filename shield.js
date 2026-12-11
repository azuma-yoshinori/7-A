// 盾：作る・入れる・動かす・当てる・描く（足すものの形）

const SHIELD_RADIUS = 48; // プレイヤーの中心からの距離（px）
const SHIELD_SPEED = 4;   // 回る速さ（ラジアン/秒）
const SHIELD_SIZE = 20;   // 盾の大きさ（当たり判定は四角）

// ① 作る：開始角度と回る速さを持った盾を1個返す
function createShield(angle, speed) {
  return {
    angle: angle,
    speed: speed,
    x: 0,
    y: 0,
    w: SHIELD_SIZE,
    h: SHIELD_SIZE
  };
}

// ② 入れる：盾をまとめて入れる配列
let shields = [];

// 最初の値に戻す（main.js の resetGame から呼ばれる）
function resetShields() {
  shields = [];
  shields.push(createShield(0, SHIELD_SPEED));
}

// ③ 動かす：角度を増やし、プレイヤーの中心を軸に円周上の位置を求める
function updateShields(dt) {
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;

  for (const shield of shields) {
    shield.angle = shield.angle + shield.speed * dt;
    const px = cx + Math.cos(shield.angle) * SHIELD_RADIUS;
    const py = cy + Math.sin(shield.angle) * SHIELD_RADIUS;
    shield.x = px - shield.w / 2;
    shield.y = py - shield.h / 2;
  }
}

// 敵に当たったら敵を倒す（enemy.js の enemies 配列を使う）
function collideShieldsWithEnemies() {
  let hitAny = false;
  for (const shield of shields) {
    for (const enemy of enemies) {
      if (aabb(shield, enemy)) {
        enemy.alive = false;
        score = score + 1;
        hitAny = true;
        if(EFFECTS.sparks){
          addSparks(enemy.x + enemy.w/2,enemy.y+enemy.h/2);
        }
      }
    }
  }
  if (hitAny) {
    enemies = enemies.filter((enemy) => enemy.alive);
  }
}

// ④ 描く：盾の向きも接線方向に合わせて回転して描画
function drawShields() {
  for (const shield of shields) {
    const cx = shield.x + shield.w / 2;
    const cy = shield.y + shield.h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(shield.angle + Math.PI / 2);
    ctx.fillStyle = "#7ef5e1";
    ctx.fillRect(-shield.w / 2, -shield.h / 2, shield.w, shield.h);
    ctx.restore();
  }
}