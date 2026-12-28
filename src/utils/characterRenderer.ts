import { CharacterId } from '../types';

// All 12 hand-crafted Lo-Fi character models extracted for shared Canvas + UI Avatar rendering

function drawCuteCat(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump wind sparkles under feet when jumping
  if (isJumping) {
    ctx.fillStyle = '#ffb7c5';
    ctx.beginPath();
    ctx.arc(-8, 28 + Math.sin(Date.now() / 60) * 3, 3, 0, Math.PI * 2);
    ctx.arc(8, 28 - Math.sin(Date.now() / 60) * 3, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 34);
    ctx.fillText('', 4, 34);
  }

  // Tail (curled fluffy tail at back with stripe) - rotates faster during jump!
  ctx.save();
  ctx.translate(-16, 8);
  const tailAngle = Math.sin(Date.now() / (isJumping ? 80 : 180)) * (isJumping ? 0.45 : 0.25) + (isJumping ? -0.3 : 0.2);
  ctx.rotate(tailAngle);
  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.ellipse(-8, -10, 8, 18, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Tail tip stripe
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.arc(-12, -22, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Cozy Sweater Body
  ctx.fillStyle = '#FF95A8'; // cozy pastel sweater
  ctx.beginPath();
  ctx.roundRect(-17, -5, 34, 28, 12);
  ctx.fill();

  // Sweater collar / knit lines
  ctx.fillStyle = '#FFF0F3';
  ctx.beginPath();
  ctx.roundRect(-13, -7, 26, 6, 3);
  ctx.fill();
  ctx.strokeStyle = '#FF758F';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-9, 5); ctx.lineTo(-9, 18);
  ctx.moveTo(0, 5); ctx.lineTo(0, 18);
  ctx.moveTo(9, 5); ctx.lineTo(9, 18);
  ctx.stroke();

  // Paws - extend downwards on jump!
  const pawY = isJumping ? 23 : 20;
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.arc(-11, pawY, 5, 0, Math.PI * 2);
  ctx.arc(11, pawY, 5, 0, Math.PI * 2);
  ctx.fill();
  // Pink paw pads
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.arc(-11, pawY + 1, 2.5, 0, Math.PI * 2);
  ctx.arc(11, pawY + 1, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#FB923C'; // Orange Mochi Fur
  ctx.beginPath();
  ctx.arc(0, -18, 18, 0, Math.PI * 2);
  ctx.fill();

  // White Muzzle / Cheeks
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(0, -13, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer ears - perk up high on jump
  const earOffset = isJumping ? -3 : 0;
  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.moveTo(-15, -28 + earOffset); ctx.lineTo(-6, -37 + earOffset); ctx.lineTo(-2, -26 + earOffset); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, -28 + earOffset); ctx.lineTo(6, -37 + earOffset); ctx.lineTo(2, -26 + earOffset); ctx.fill();
  // Inner ears pink
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.moveTo(-13, -29 + earOffset); ctx.lineTo(-7, -34 + earOffset); ctx.lineTo(-4, -27 + earOffset); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(13, -29 + earOffset); ctx.lineTo(7, -34 + earOffset); ctx.lineTo(4, -27 + earOffset); ctx.fill();

  // Forehead Tabby Stripes
  ctx.fillStyle = '#E07A28';
  ctx.fillRect(-2, -34 + earOffset, 4, 6);
  ctx.fillRect(-7, -32 + earOffset, 3, 5);
  ctx.fillRect(4, -32 + earOffset, 3, 5);

  // Big Shiny Anime Eyes
  ctx.fillStyle = '#2B2D42';
  ctx.beginPath();
  ctx.ellipse(-7, -20, 3.5, isJumping ? 5.2 : 4.5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -20, 3.5, isJumping ? 5.2 : 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye Highlight Sparks (White dots)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-8, -22, 1.6, 0, Math.PI * 2);
  ctx.arc(6, -22, 1.6, 0, Math.PI * 2);
  ctx.arc(-6, -18, 0.9, 0, Math.PI * 2);
  ctx.arc(8, -18, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Rosy Cheek Blush
  ctx.fillStyle = 'rgba(255, 120, 150, 0.55)';
  ctx.beginPath();
  ctx.arc(-12, -14, 4, 0, Math.PI * 2);
  ctx.arc(12, -14, 4, 0, Math.PI * 2);
  ctx.fill();

  // Tiny Pink Heart Nose & Mouth
  ctx.fillStyle = '#FF6584';
  ctx.beginPath();
  ctx.arc(0, -15, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6C483F';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  if (isJumping) {
    ctx.arc(0, -12, 3, 0, Math.PI);
  } else {
    ctx.arc(-2, -13, 2, 0, Math.PI);
    ctx.arc(2, -13, 2, 0, Math.PI);
  }
  ctx.stroke();

  // Cozy Lo-Fi Headphones accessory
  ctx.strokeStyle = '#9E8FB2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -20, 20, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.fillStyle = '#FFCAD4';
  ctx.beginPath();
  ctx.roundRect(-21, -26, 6, 12, 3);
  ctx.roundRect(15, -26, 6, 12, 3);
  ctx.fill();
}

function drawCuteSpirit(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Outer glowing aura - expands on jump
  const auraRadius = isJumping ? 34 : 28;
  const auraGrad = ctx.createRadialGradient(0, -5, 5, 0, -5, auraRadius);
  auraGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  auraGrad.addColorStop(1, 'rgba(216, 180, 254, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, -5, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  // Stardust motes under ghost when jumping
  if (isJumping) {
    ctx.fillStyle = '#e9d5ff';
    ctx.font = '10px sans-serif';
    ctx.fillText('⭐', -14, 28);
    ctx.fillText('', 6, 26);
  }

  // Ghost Marshmallow Body
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.arc(0, -14, 18, Math.PI, 0);
  ctx.lineTo(18, 10);
  const waveSpeed = isJumping ? 80 : 150;
  const wave = Math.sin(Date.now() / waveSpeed) * (isJumping ? 5 : 3);
  ctx.quadraticCurveTo(12, 20 + wave, 6, 12);
  ctx.quadraticCurveTo(0, 22 - wave, -6, 12);
  ctx.quadraticCurveTo(-12, 20 + wave, -18, 10);
  ctx.closePath();
  ctx.fill();

  // Big sparkly eyes
  ctx.fillStyle = '#3B2E56';
  ctx.beginPath();
  ctx.arc(-7, -15, 3.2, 0, Math.PI * 2);
  ctx.arc(7, -15, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-8, -17, 1.4, 0, Math.PI * 2);
  ctx.arc(6, -17, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Soft cheeks
  ctx.fillStyle = 'rgba(255, 175, 204, 0.7)';
  ctx.beginPath();
  ctx.arc(-11, -11, 4, 0, Math.PI * 2);
  ctx.arc(11, -11, 4, 0, Math.PI * 2);
  ctx.fill();

  // Adorable happy mouth
  ctx.strokeStyle = '#5B4E76';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, -11, isJumping ? 3.5 : 2.5, 0, Math.PI);
  ctx.stroke();

  // Detailed Boba Tea Cup in ghost hands - tilts when jumping
  ctx.save();
  if (isJumping) ctx.rotate(-0.15);
  ctx.fillStyle = '#A7F3D0';
  ctx.beginPath();
  ctx.roundRect(-7, 0, 14, 14, 3);
  ctx.fill();
  ctx.fillStyle = '#FDE68A';
  ctx.fillRect(-7, 4, 14, 5);
  ctx.fillStyle = '#374151';
  ctx.beginPath();
  ctx.arc(-3, 10, 1.5, 0, Math.PI * 2);
  ctx.arc(2, 11, 1.5, 0, Math.PI * 2);
  ctx.arc(0, 8, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#F472B6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1, 0); ctx.lineTo(4, -6);
  ctx.stroke();
  ctx.restore();
}

function drawCuteChibi(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump sparkles under shoes
  if (isJumping) {
    ctx.fillStyle = '#FFCAD4';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 28);
    ctx.fillText('', 4, 28);
  }

  // Bear Hoodie Body
  ctx.fillStyle = '#B8A5D6';
  ctx.beginPath();
  ctx.roundRect(-17, -5, 34, 28, 10);
  ctx.fill();

  // Front Hoodie Pocket
  ctx.fillStyle = '#A28EC3';
  ctx.beginPath();
  ctx.roundRect(-10, 8, 20, 10, 4);
  ctx.fill();
  ctx.fillStyle = '#FFCAD4';
  ctx.font = '10px sans-serif';
  ctx.fillText('', -4, 16);

  // Jump hands raised!
  if (isJumping) {
    ctx.fillStyle = '#FFE5D9';
    ctx.beginPath();
    ctx.arc(-18, -2, 4.5, 0, Math.PI * 2);
    ctx.arc(18, -2, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Chibi Head
  ctx.fillStyle = '#FFE5D9';
  ctx.beginPath();
  ctx.arc(0, -16, 17, 0, Math.PI * 2);
  ctx.fill();

  // Bear Hood frame
  ctx.fillStyle = '#B8A5D6';
  ctx.beginPath();
  ctx.arc(0, -18, 19, Math.PI * 0.8, Math.PI * 2.2);
  ctx.fill();

  // Bear Ears on Hood - bounce on jump
  const earY = isJumping ? -34 : -31;
  ctx.beginPath();
  ctx.arc(-15, earY, 7, 0, Math.PI * 2);
  ctx.arc(15, earY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFCAD4';
  ctx.beginPath();
  ctx.arc(-15, earY, 4, 0, Math.PI * 2);
  ctx.arc(15, earY, 4, 0, Math.PI * 2);
  ctx.fill();

  // Headphones
  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, -18, 20, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  ctx.fillStyle = '#E29587';
  ctx.beginPath();
  ctx.roundRect(-22, -24, 6, 14, 3);
  ctx.roundRect(16, -24, 6, 14, 3);
  ctx.fill();
  ctx.fillStyle = '#FFCAD4';
  ctx.beginPath();
  ctx.arc(-19, -17, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#3D2838';
  ctx.beginPath();
  ctx.ellipse(-6, -17, 3.2, 4.2, 0, 0, Math.PI * 2);
  ctx.ellipse(6, -17, 3.2, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -19, 1.5, 0, Math.PI * 2);
  ctx.arc(5, -19, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Cheeks
  ctx.fillStyle = 'rgba(255, 140, 160, 0.6)';
  ctx.beginPath();
  ctx.arc(-10, -12, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -12, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#5A3D4C';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -12, isJumping ? 3.5 : 2.5, 0, Math.PI);
  ctx.stroke();
}

const CHAR_INK = '#151828';

// 7. LO-FI STREETWEAR BUNNY — Oversized mint hoodie, studio headphones, floppy animated ears & cotton tail
function drawCuteBunny(ctx: CanvasRenderingContext2D, vy: number) {
  const earWave = Math.max(-0.22, Math.min(0.28, vy * 0.025));
  const t = Date.now() * 0.004;

  // Fluffy cotton tail behind
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-15, 11, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Long left ear (upright, lively bounce)
  ctx.save();
  ctx.translate(-7, -14);
  ctx.rotate(-0.18 + earWave);
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -10, 5.2, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F9A8D4';
  ctx.beginPath();
  ctx.ellipse(0, -10, 2.5, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right ear (stylish folded tip)
  ctx.save();
  ctx.translate(7, -14);
  ctx.rotate(0.2 + earWave * 1.15);
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -9, 5.2, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F9A8D4';
  ctx.beginPath();
  ctx.ellipse(0, -8.5, 2.4, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cute flopped tip
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.ellipse(5, -14, 5.5, 3.4, 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Oversized Mint Lo-Fi Hoodie body
  ctx.fillStyle = '#34D399';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-15, 1, 30, 19, [8, 8, 10, 10]);
  ctx.fill();
  ctx.stroke();

  // Hoodie kangaroo pocket + drawstrings
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.roundRect(-9, 10, 18, 7, 4);
  ctx.fill();
  ctx.strokeStyle = '#FFFDF5';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.lineTo(-4.5, 11);
  ctx.moveTo(4, 4);
  ctx.lineTo(4.5, 11);
  ctx.stroke();

  // Cute feet kicking slightly
  const kick = Math.sin(t * 2) * 1.5;
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21 + kick, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21 - kick, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -6, 15.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Studio Headphones headband & glowing coral earcups
  ctx.strokeStyle = '#2A304C';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, -7, 16.5, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  [-15.5, 15.5].forEach((hx) => {
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(hx - 3.5, -11, 7, 11, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.arc(hx, -5.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Rosy cheeks + expressive glossy eyes + tiny pink nose
  ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-8.5, -3.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(8.5, -3.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  [-5.5, 5.5].forEach((ex) => {
    ctx.fillStyle = CHAR_INK;
    ctx.beginPath();
    ctx.arc(ex, -6.5, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.9, -7.5, 1.0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#F472B6';
  ctx.beginPath();
  ctx.ellipse(0, -4.2, 2.1, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
}

// 8. DJ CHILL PENGUIN — Coral knit beanie with pom-pom, retro round shades, flowing striped scarf & flapping wings
function drawCutePenguin(ctx: CanvasRenderingContext2D, vy: number) {
  const wingAngle = Math.max(-0.5, Math.min(0.6, vy * 0.045));
  const scarfTrail = Math.max(-5, Math.min(8, vy * 0.45));

  // Animated flippers
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.translate(dir * 14, 3);
    ctx.rotate(dir * (0.35 + wingAngle));
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(dir * 3, 4, 4.5, 9.5, dir * -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Orange webbed feet
  ctx.fillStyle = '#FB923C';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21, 6, 3.2, -0.1, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 6, 3.2, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Plump dark-navy penguin body
  ctx.fillStyle = '#1E293B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 2, 16, 19.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Creamy white belly + heart-shaped face patch
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.ellipse(0, 6.5, 11.2, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4.8, -6.5, 6.4, 0, Math.PI * 2);
  ctx.arc(4.8, -6.5, 6.4, 0, Math.PI * 2);
  ctx.fill();

  // Flowing striped scarf
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-13.5, 0, 27, 6.5, 3.5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFBE2E';
  ctx.fillRect(-6, 1, 4, 4.5);
  ctx.fillRect(4, 1, 4, 4.5);
  // Trailing scarf tail
  ctx.fillStyle = '#FF7E6B';
  ctx.beginPath();
  ctx.moveTo(8, 5);
  ctx.quadraticCurveTo(15, 9 + scarfTrail * 0.5, 13, 15 + scarfTrail);
  ctx.lineTo(7, 14 + scarfTrail * 0.8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Retro round Lo-Fi tinted sunglasses with crisp sheen
  [-5.8, 5.8].forEach((gx) => {
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(gx, -6.8, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx - 2.2, -8.5);
    ctx.lineTo(gx + 0.5, -5.5);
    ctx.stroke();
  });
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-1.2, -6.8);
  ctx.lineTo(1.2, -6.8);
  ctx.stroke();

  // Cute golden-orange beak
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -2.5);
  ctx.lineTo(4, -2.5);
  ctx.lineTo(0, 2.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Coral knit beanie + fluffy pom-pom
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.arc(0, -13, 13.5, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFBE2E';
  ctx.beginPath();
  ctx.roundRect(-14.5, -16, 29, 5, 2.5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.arc(0, -27.5, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

// 9. URBAN RACCOON — Olive bomber jacket, bandit mask, backwards cap & striped tail
function drawCuteRaccoon(ctx: CanvasRenderingContext2D, vy: number) {
  const tailWag = Math.sin(Date.now() * 0.008) * 0.16 + Math.max(-0.25, Math.min(0.25, vy * 0.02));

  // Fluffy striped tail swinging behind
  ctx.save();
  ctx.translate(-12, 12);
  ctx.rotate(-0.4 + tailWag);
  ctx.fillStyle = '#94A3B8';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.ellipse(-7, 2, 10.5, 5.5, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Dark tail rings
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(-11, -2.2, 3.2, 8.2);
  ctx.fillRect(-5, -2.2, 3.2, 8.2);
  ctx.restore();

  // Olive bomber jacket body
  ctx.fillStyle = '#4D7C0F';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-14.5, 2, 29, 18.5, [8, 8, 9, 9]);
  ctx.fill();
  ctx.stroke();

  // Cream t-shirt center & bomber zipper
  ctx.fillStyle = '#FEF3C7';
  ctx.fillRect(-4.5, 3, 9, 16);
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.lineTo(0, 19);
  ctx.stroke();

  // Sneakers
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-11, 19.5, 8.5, 4.5, 2.5);
  ctx.roundRect(2.5, 19.5, 8.5, 4.5, 2.5);
  ctx.fill();
  ctx.stroke();

  // Pointy raccoon ears
  [-10.5, 10.5].forEach((ex, i) => {
    ctx.fillStyle = '#64748B';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ex - 5, -12);
    ctx.lineTo(ex + (i === 0 ? -3 : 3), -23);
    ctx.lineTo(ex + 5, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(ex + (i === 0 ? -1 : 1), -17, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Head
  ctx.fillStyle = '#94A3B8';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -6, 16, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Signature bandit eye mask
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-6.5, -6.5, 6.2, 4.4, -0.18, 0, Math.PI * 2);
  ctx.ellipse(6.5, -6.5, 6.2, 4.4, 0.18, 0, Math.PI * 2);
  ctx.fill();

  // White snout & cute eyebrows
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.ellipse(0, -1.5, 7.5, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-9, -12, 4.5, 2);
  ctx.fillRect(4.5, -12, 4.5, 2);

  // Sparkling amber eyes + dark button nose
  [-6, 6].forEach((ex) => {
    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.arc(ex, -6.5, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.7, -7.3, 0.9, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = CHAR_INK;
  ctx.beginPath();
  ctx.ellipse(0, -3.2, 2.6, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Backwards streetwear cap
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -13, 12.2, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Cap brim sticking back
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.roundRect(-18.5, -16, 10, 4, 2);
  ctx.fill();
  ctx.stroke();
}

// 10. SHIBA INU — Curly donut tail, cozy knitted coral sweater, gold chain & shades on forehead
function drawCuteShiba(ctx: CanvasRenderingContext2D, vy: number) {
  const earBob = Math.max(-2, Math.min(3, vy * 0.16));

  // Curly Shiba donut tail behind
  ctx.fillStyle = '#F59E0B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.arc(-15, 10, 6.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(-15, 10, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Cozy ribbed sweater body
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-14.5, 2, 29, 18.5, [8, 8, 9, 9]);
  ctx.fill();
  ctx.stroke();

  // Gold Lo-Fi medallion chain on sweater
  ctx.strokeStyle = '#FFBE2E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 3, 7, 0.25 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 11.5, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream paws
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21, 5.2, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 5.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Triangular Shiba ears
  [-11, 11].forEach((ex, i) => {
    ctx.fillStyle = '#F59E0B';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(ex - 5, -12);
    ctx.lineTo(ex + (i === 0 ? -3 : 3), -24 + earBob);
    ctx.lineTo(ex + 5, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(ex - 2.5, -14);
    ctx.lineTo(ex + (i === 0 ? -1.5 : 1.5), -20 + earBob);
    ctx.lineTo(ex + 2.5, -14.5);
    ctx.closePath();
    ctx.fill();
  });

  // Plump golden-amber Shiba head
  ctx.fillStyle = '#F59E0B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -6, 16.2, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Fluffy cream Shiba cheeks & muzzle
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.ellipse(-7, -2, 8.2, 6.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -2, 8.2, 6.2, 0, 0, Math.PI * 2);
  ctx.ellipse(0, -1, 7.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Signature cream dot eyebrows
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.ellipse(-5.5, -11.5, 2.4, 1.5, -0.2, 0, Math.PI * 2);
  ctx.ellipse(5.5, -11.5, 2.4, 1.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Happy glossy eyes + nose + Shiba smile
  [-5.8, 5.8].forEach((ex) => {
    ctx.fillStyle = CHAR_INK;
    ctx.beginPath();
    ctx.arc(ex, -6.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.8, -7.4, 0.9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = CHAR_INK;
  ctx.beginPath();
  ctx.ellipse(0, -3.5, 2.7, 1.9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-2.2, -1.2, 2.2, 0, Math.PI * 0.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2.2, -1.2, 2.2, Math.PI * 0.15, Math.PI);
  ctx.stroke();

  // Cool sunglasses perched on forehead
  [-5.5, 5.5].forEach((gx) => {
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#FFBE2E';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(gx - 4.5, -19.5, 9, 5.5, 2.2);
    ctx.fill();
    ctx.stroke();
  });
}

// 11. LEGENDARY LO-FI DRAGON — Flapping wings, golden horns, glowing cyan crest & fiery tail tip
function drawCuteDragon(ctx: CanvasRenderingContext2D, vy: number) {
  const flap = Math.sin(Date.now() * 0.014) * 0.28 + Math.max(-0.4, Math.min(0.4, vy * 0.035));

  // Flapping bat-dragon wings behind body
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.translate(dir * 12, 0);
    ctx.rotate(dir * (0.25 + flap));
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(dir * 16, -10);
    ctx.lineTo(dir * 13, 4);
    ctx.lineTo(dir * 7, 1);
    ctx.lineTo(dir * 5, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Dragon tail with flickering golden flame tip
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 12);
  ctx.quadraticCurveTo(-22, 16, -21, 5);
  ctx.stroke();
  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 3.6;
  ctx.stroke();

  const flamePulse = 1 + Math.sin(Date.now() * 0.025) * 0.2;
  ctx.save();
  ctx.translate(-21, 3);
  ctx.scale(flamePulse, flamePulse);
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.quadraticCurveTo(5, -2, 0, 3);
  ctx.quadraticCurveTo(-5, -2, 0, -8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(0, -1.5, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Indigo-violet dragon body + cream striped belly
  ctx.fillStyle = '#6366F1';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 6, 14.5, 14.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.ellipse(0, 8, 9.2, 10.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(21, 24, 40, 0.25)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-7, 5);
  ctx.lineTo(7, 5);
  ctx.moveTo(-8, 10);
  ctx.lineTo(8, 10);
  ctx.stroke();

  // Little claws
  ctx.fillStyle = '#4F46E5';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Golden curved dragon horns
  [-8.5, 8.5].forEach((hx, i) => {
    ctx.fillStyle = '#FFBE2E';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(hx - 3, -15);
    ctx.quadraticCurveTo(hx + (i === 0 ? -7 : 7), -24, hx + (i === 0 ? -2 : 2), -26);
    ctx.lineTo(hx + 3, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Glowing cyan crest fin on top
  ctx.fillStyle = '#38BDF8';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -18);
  ctx.lineTo(0, -25);
  ctx.lineTo(4, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dragon head
  ctx.fillStyle = '#818CF8';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -7, 15.5, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Luminous golden eyes + cute little fangs
  [-6, 6].forEach((ex) => {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ex, -7.5, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = CHAR_INK;
    ctx.beginPath();
    ctx.ellipse(ex, -7.5, 1.3, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 1, -8.8, 1.0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Smug cozy dragon grin with 2 tiny white fangs
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, -3, 5.5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.moveTo(-3.5, -1.2);
  ctx.lineTo(-2, 2);
  ctx.lineTo(-0.8, -0.5);
  ctx.moveTo(3.5, -1.2);
  ctx.lineTo(2, 2);
  ctx.lineTo(0.8, -0.5);
  ctx.fill();
}

// 12. CAPYBARA SENSEI — Ultimate cozy boss: Japanese haori robe, gold headphones, chill squint & iconic yuzu tangerine on head
function drawCuteCapybara(ctx: CanvasRenderingContext2D, vy: number) {
  const yuzuBounce = Math.max(-2.5, Math.min(3.5, vy * 0.2));
  const t = Date.now() * 0.004;

  // Cozy Japanese Haori robe body (deep teal with gold trim)
  ctx.fillStyle = '#0F766E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-16.5, 2, 33, 19, [10, 10, 11, 11]);
  ctx.fill();
  ctx.stroke();

  // Cream kimono lapel + gold obi sash
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.moveTo(-6, 2);
  ctx.lineTo(0, 13);
  ctx.lineTo(6, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFBE2E';
  ctx.fillRect(-15, 13, 30, 4.5);
  ctx.strokeRect(-15, 13, 30, 4.5);

  // Stubby cute capybara paws
  ctx.fillStyle = '#92400E';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-8, 21.5, 5.5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 21.5, 5.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Small rounded capybara ears
  [-13.5, 13.5].forEach((ex) => {
    ctx.fillStyle = '#92400E';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ex, -14, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Iconic broad chill Capybara head (warm caramel brown)
  ctx.fillStyle = '#B45309';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-17.5, -18, 35, 23, [12, 12, 10, 10]);
  ctx.fill();
  ctx.stroke();

  // Darker snout muzzle patch
  ctx.fillStyle = '#92400E';
  ctx.beginPath();
  ctx.roundRect(-10, -8, 20, 11.5, 6);
  ctx.fill();

  // Rosy spa blush
  ctx.fillStyle = 'rgba(255, 126, 107, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-12, -5.5, 3.6, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(12, -5.5, 3.6, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ultimate unbothered zen horizontal-line eyes
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12.5, -10.5);
  ctx.lineTo(-6.5, -10.5);
  ctx.moveTo(6.5, -10.5);
  ctx.lineTo(12.5, -10.5);
  ctx.stroke();

  // Cute nostrils & zen 'w' smile
  ctx.fillStyle = CHAR_INK;
  ctx.beginPath();
  ctx.arc(-3.5, -4.5, 1.6, 0, Math.PI * 2);
  ctx.arc(3.5, -4.5, 1.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -3);
  ctx.lineTo(0, -0.5);
  ctx.moveTo(-3.5, 0.2);
  ctx.quadraticCurveTo(0, 2.2, 3.5, 0.2);
  ctx.stroke();

  // Gold headphones resting around neck
  [-11, 11].forEach((hx) => {
    ctx.fillStyle = '#FFBE2E';
    ctx.strokeStyle = CHAR_INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(hx - 3, 2, 6, 7.5, 3);
    ctx.fill();
    ctx.stroke();
  });

  // ICONIC YUZU TANGERINE WITH LEAF BALANCED ON HEAD!
  const yzY = -23 + yuzuBounce;
  ctx.fillStyle = '#FB923C';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, yzY, 7.2, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Tangerine gloss highlight
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.ellipse(-2.5, yzY - 2, 2.2, 1.1, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Fresh green leaf on top of tangerine
  ctx.fillStyle = '#34D399';
  ctx.strokeStyle = CHAR_INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(4.2, yzY - 6.2, 4.5, 2.3, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Floating tiny spa bubbles around Capybara
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
  ctx.lineWidth = 1.4;
  const b1 = Math.sin(t) * 2.5;
  ctx.beginPath();
  ctx.arc(17, -19 + b1, 2.8, 0, Math.PI * 2);
  ctx.arc(-18, -14 - b1, 2.1, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCuteFox(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump leaf particles under feet
  if (isJumping) {
    ctx.fillStyle = '#f97316';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 28);
    ctx.fillText('', 4, 28);
  }

  // Fluffy Fox Tail with creamy white tip
  ctx.save();
  ctx.translate(-16, 8);
  const tailAngle = Math.sin(Date.now() / (isJumping ? 80 : 180)) * (isJumping ? 0.45 : 0.25) + (isJumping ? -0.3 : 0.2);
  ctx.rotate(tailAngle);
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.ellipse(-10, -10, 9, 20, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Creamy white tip
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.arc(-14, -24, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Body in cozy scarf & jacket
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.roundRect(-17, -5, 34, 28, 12);
  ctx.fill();

  // Cozy Scarf around neck
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.roundRect(-14, -8, 28, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#EA580C';
  ctx.fillRect(-6, -4, 5, 12); // scarf tail

  // White belly fur patch
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(0, 10, 8, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Paws
  const pawY = isJumping ? 23 : 20;
  ctx.fillStyle = '#1E293B'; // dark fox paws
  ctx.beginPath();
  ctx.arc(-11, pawY, 5, 0, Math.PI * 2);
  ctx.arc(11, pawY, 5, 0, Math.PI * 2);
  ctx.fill();

  // Fox Head
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.arc(0, -18, 18, 0, Math.PI * 2);
  ctx.fill();

  // White Cheeks
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(-8, -13, 7, 6, -0.2, 0, Math.PI * 2);
  ctx.ellipse(8, -13, 7, 6, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Pointy Ears with black tips & pink inner
  const earOffset = isJumping ? -3 : 0;
  // Left ear
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(-16, -28 + earOffset); ctx.lineTo(-8, -38 + earOffset); ctx.lineTo(-3, -26 + earOffset); ctx.fill();
  ctx.fillStyle = '#1E293B'; // Black tip
  ctx.beginPath();
  ctx.moveTo(-16, -28 + earOffset); ctx.lineTo(-8, -38 + earOffset); ctx.lineTo(-12, -31 + earOffset); ctx.fill();
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.moveTo(-14, -29 + earOffset); ctx.lineTo(-9, -35 + earOffset); ctx.lineTo(-5, -27 + earOffset); ctx.fill();

  // Right ear
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(16, -28 + earOffset); ctx.lineTo(8, -38 + earOffset); ctx.lineTo(3, -26 + earOffset); ctx.fill();
  ctx.fillStyle = '#1E293B'; // Black tip
  ctx.beginPath();
  ctx.moveTo(16, -28 + earOffset); ctx.lineTo(8, -38 + earOffset); ctx.lineTo(12, -31 + earOffset); ctx.fill();
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.moveTo(13, -29 + earOffset); ctx.lineTo(9, -35 + earOffset); ctx.lineTo(5, -27 + earOffset); ctx.fill();

  // Kitsune mask on side of head
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(14, -24, 6, 8, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.arc(13, -26, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-7, -20, 3.5, isJumping ? 5.2 : 4.5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -20, 3.5, isJumping ? 5.2 : 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-8, -22, 1.6, 0, Math.PI * 2);
  ctx.arc(6, -22, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Cheeks & Cute Black Nose
  ctx.fillStyle = 'rgba(244, 114, 182, 0.6)';
  ctx.beginPath();
  ctx.arc(-11, -14, 3.5, 0, Math.PI * 2);
  ctx.arc(11, -14, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(0, -15, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawCutePanda(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump bamboo sparkles
  if (isJumping) {
    ctx.fillStyle = '#34d399';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 28);
    ctx.fillText('⭐', 4, 28);
  }

  // Tail
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-15, 12, 6, 0, Math.PI * 2);
  ctx.fill();

  // Oversized Sky-Blue Hoodie Body
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.roundRect(-17, -5, 34, 28, 12);
  ctx.fill();

  // Front Hoodie Pocket
  ctx.fillStyle = '#0284C7';
  ctx.beginPath();
  ctx.roundRect(-10, 8, 20, 10, 4);
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.font = '9px sans-serif';
  ctx.fillText('', -4, 16);

  // Hoodie Drawstrings
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-5, -4); ctx.lineTo(-5, 6);
  ctx.moveTo(5, -4); ctx.lineTo(5, 6);
  ctx.stroke();

  // White Panda Paws
  const pawY = isJumping ? 23 : 20;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-11, pawY, 5, 0, Math.PI * 2);
  ctx.arc(11, pawY, 5, 0, Math.PI * 2);
  ctx.fill();

  // Panda Head
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, -18, 18, 0, Math.PI * 2);
  ctx.fill();

  // Black Panda Ears
  const earY = isJumping ? -34 : -31;
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-14, earY, 6.5, 0, Math.PI * 2);
  ctx.arc(14, earY, 6.5, 0, Math.PI * 2);
  ctx.fill();

  // Black Eye Patches
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-7, -19, 5.5, 7, -0.2, 0, Math.PI * 2);
  ctx.ellipse(7, -19, 5.5, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Cute Shiny Eyes inside patches
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-7, -19, 2.8, 3.8, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -19, 2.8, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-6.5, -19, 1.8, 0, Math.PI * 2);
  ctx.arc(7.5, -19, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7.5, -20.5, 1.0, 0, Math.PI * 2);
  ctx.arc(6.5, -20.5, 1.0, 0, Math.PI * 2);
  ctx.fill();

  // Cheeks & Cute Nose
  ctx.fillStyle = 'rgba(255, 182, 193, 0.7)';
  ctx.beginPath();
  ctx.arc(-12, -13, 3.5, 0, Math.PI * 2);
  ctx.arc(12, -13, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(0, -14.5, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuteOwl(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump moon sparkles
  if (isJumping) {
    ctx.fillStyle = '#fef08a';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 28);
    ctx.fillText('', 4, 28);
  }

  // Fluffy Wings on sides - flap outwards on jump!
  const wingAngle = isJumping ? 0.6 : 0.15 + Math.sin(Date.now() / 150) * 0.1;
  // Left Wing
  ctx.save();
  ctx.translate(-14, -2);
  ctx.rotate(-wingAngle);
  ctx.fillStyle = '#6EE7B7';
  ctx.beginPath();
  ctx.ellipse(-8, 6, 7, 15, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right Wing
  ctx.save();
  ctx.translate(14, -2);
  ctx.rotate(wingAngle);
  ctx.fillStyle = '#6EE7B7';
  ctx.beginPath();
  ctx.ellipse(8, 6, 7, 15, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Round Owl Body
  ctx.fillStyle = '#A7F3D0';
  ctx.beginPath();
  ctx.roundRect(-16, -10, 32, 33, 14);
  ctx.fill();

  // Feathery Belly Pattern
  ctx.fillStyle = '#ECFDF5';
  ctx.beginPath();
  ctx.ellipse(0, 5, 11, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(-4, 2, 3, 0, Math.PI);
  ctx.arc(4, 2, 3, 0, Math.PI);
  ctx.arc(0, 8, 3, 0, Math.PI);
  ctx.stroke();

  // Cozy Scarf around neck
  ctx.fillStyle = '#C084FC';
  ctx.beginPath();
  ctx.roundRect(-13, -12, 26, 7, 3);
  ctx.fill();

  // Owl Head Tufts (Ear feathers)
  const tuftOffset = isJumping ? -3 : 0;
  ctx.fillStyle = '#6EE7B7';
  ctx.beginPath();
  ctx.moveTo(-14, -22 + tuftOffset); ctx.lineTo(-8, -32 + tuftOffset); ctx.lineTo(-4, -22 + tuftOffset); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(14, -22 + tuftOffset); ctx.lineTo(8, -32 + tuftOffset); ctx.lineTo(4, -22 + tuftOffset); ctx.fill();

  // Big Expressive Owl Eyes
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.arc(-7, -20, 7.5, 0, Math.PI * 2);
  ctx.arc(7, -20, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-7, -20, 4.2, 0, Math.PI * 2);
  ctx.arc(7, -20, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-8, -22, 1.8, 0, Math.PI * 2);
  ctx.arc(6, -22, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Golden Beak
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(0, -18); ctx.lineTo(-3, -13); ctx.lineTo(3, -13); ctx.closePath();
  ctx.fill();

  // Tiny Star accessory on top of head
  ctx.fillStyle = '#FDE047';
  ctx.font = '10px sans-serif';
  ctx.fillText('⭐', -5, -30 + tuftOffset);
}

const CHARACTER_GLOW: Record<CharacterId, string> = {
  cat: 'rgba(244, 114, 182, 0.24)',
  fox: 'rgba(249, 115, 22, 0.24)',
  panda: 'rgba(56, 189, 248, 0.24)',
  owl: 'rgba(167, 243, 208, 0.24)',
  spirit: 'rgba(56, 189, 248, 0.28)',
  chibi: 'rgba(192, 132, 252, 0.26)',
  bunny: 'rgba(251, 191, 36, 0.24)',
  penguin: 'rgba(56, 189, 248, 0.24)',
  raccoon: 'rgba(161, 161, 170, 0.24)',
  shiba: 'rgba(245, 158, 11, 0.26)',
  dragon: 'rgba(129, 140, 248, 0.28)',
  capybara: 'rgba(180, 83, 9, 0.24)',
};

export function drawCharacterModel(
  ctx: CanvasRenderingContext2D,
  characterId: CharacterId,
  vy: number,
  options?: { withHalo?: boolean; timeMs?: number }
): void {
  if (options?.withHalo) {
    ctx.save();
    ctx.fillStyle = CHARACTER_GLOW[characterId] || 'rgba(255, 202, 212, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 2, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  switch (characterId) {
    case 'cat':
      drawCuteCat(ctx, vy);
      break;
    case 'fox':
      drawCuteFox(ctx, vy);
      break;
    case 'panda':
      drawCutePanda(ctx, vy);
      break;
    case 'owl':
      drawCuteOwl(ctx, vy);
      break;
    case 'spirit':
      drawCuteSpirit(ctx, vy);
      break;
    case 'chibi':
      drawCuteChibi(ctx, vy);
      break;
    case 'bunny':
      drawCuteBunny(ctx, vy);
      break;
    case 'penguin':
      drawCutePenguin(ctx, vy);
      break;
    case 'raccoon':
      drawCuteRaccoon(ctx, vy);
      break;
    case 'shiba':
      drawCuteShiba(ctx, vy);
      break;
    case 'dragon':
      drawCuteDragon(ctx, vy);
      break;
    case 'capybara':
      drawCuteCapybara(ctx, vy);
      break;
    default:
      drawCuteCat(ctx, vy);
      break;
  }

  // Subtle cozy specular rim highlight on top-left for polished sticker look
  const t = options?.timeMs ?? Date.now();
  const twinkle = 0.35 + Math.sin(t * 0.004) * 0.2;
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, ' + twinkle.toFixed(2) + ')';
  ctx.beginPath();
  ctx.ellipse(-7, -14, 3.2, 1.5, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
