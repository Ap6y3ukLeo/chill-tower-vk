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

function drawCuteBunny(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Jump stars under feet
  if (isJumping) {
    ctx.fillStyle = '#FEF08A';
    ctx.font = '10px sans-serif';
    ctx.fillText('⭐', -12, 28);
    ctx.fillText('', 4, 28);
  }

  // Long Bunny Ears with dynamic tilt - stretches back like wings when jumping!
  const earTilt = isJumping ? -0.45 : Math.max(-0.25, Math.min(0.25, vy * 0.02));
  ctx.save();
  ctx.translate(0, -22);

  // Left Ear
  ctx.save();
  ctx.translate(-8, 0);
  ctx.rotate(-0.15 + earTilt);
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(0, -16, 5.5, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.ellipse(0, -16, 3, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right Ear
  ctx.save();
  ctx.translate(8, 0);
  ctx.rotate(0.15 - earTilt);
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(0, -16, 5.5, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.ellipse(0, -16, 3, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();

  // Fluffy Tail behind - wiggles on jump
  const tailShift = isJumping ? Math.sin(Date.now() / 60) * 3 : 0;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-16 + tailShift, 12, 7, 0, Math.PI * 2);
  ctx.fill();

  // Pastel Star Onesie
  ctx.fillStyle = '#BAE6FD';
  ctx.beginPath();
  ctx.roundRect(-16, -5, 32, 27, 10);
  ctx.fill();

  // Star patterns
  ctx.fillStyle = '#FEF08A';
  ctx.font = '8px sans-serif';
  ctx.fillText('⭐', -10, 8);
  ctx.fillText('', 3, 16);

  // Bunny Head
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.arc(0, -16, 17, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#2D3748';
  ctx.beginPath();
  ctx.ellipse(-6, -17, 3.2, isJumping ? 4.8 : 4.2, 0, 0, Math.PI * 2);
  ctx.ellipse(6, -17, 3.2, isJumping ? 4.8 : 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -19, 1.5, 0, Math.PI * 2);
  ctx.arc(5, -19, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Nose & mouth
  ctx.fillStyle = '#F472B6';
  ctx.beginPath();
  ctx.moveTo(0, -14); ctx.lineTo(-2, -16); ctx.lineTo(2, -16); ctx.fill();

  ctx.strokeStyle = '#4A5568';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(-1.8, -13, 1.8, 0, Math.PI);
  ctx.arc(1.8, -13, 1.8, 0, Math.PI);
  ctx.stroke();

  // Rosy cheeks
  ctx.fillStyle = 'rgba(255, 182, 193, 0.7)';
  ctx.beginPath();
  ctx.arc(-10, -13, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -13, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawCutePenguin(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  if (isJumping) {
    ctx.fillStyle = '#38bdf8';
    ctx.font = '10px sans-serif';
    ctx.fillText('', -12, 28);
    ctx.fillText('', 4, 28);
  }

  // Flippers
  const flipperAngle = isJumping ? 0.6 : Math.sin(Date.now() / 150) * 0.2;
  ctx.save();
  ctx.translate(-14, 2);
  ctx.rotate(-flipperAngle);
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-5, 6, 5, 12, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, 2);
  ctx.rotate(flipperAngle);
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(5, 6, 5, 12, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dark Oval Body
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Belly
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(0, 3, 11, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Red Scarf
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.roundRect(-13, -8, 26, 7, 3);
  ctx.fill();
  ctx.fillRect(4, -4, 6, 12);

  // Orange Feet
  ctx.fillStyle = '#F97316';
  const feetY = isJumping ? 22 : 19;
  ctx.beginPath();
  ctx.ellipse(-7, feetY, 6, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(7, feetY, 6, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-6, -15, 3, 0, Math.PI * 2);
  ctx.arc(6, -15, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -17, 1.2, 0, Math.PI * 2);
  ctx.arc(5, -17, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Cute Orange Beak
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(-4, -14);
  ctx.lineTo(4, -14);
  ctx.closePath();
  ctx.fill();

  // Cheeks
  ctx.fillStyle = 'rgba(244, 114, 182, 0.6)';
  ctx.beginPath();
  ctx.arc(-10, -10, 3, 0, Math.PI * 2);
  ctx.arc(10, -10, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuteRaccoon(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Striped Tail
  ctx.save();
  ctx.translate(-16, 8);
  const tailAngle = Math.sin(Date.now() / 150) * 0.3;
  ctx.rotate(tailAngle);
  ctx.fillStyle = '#64748B';
  ctx.beginPath();
  ctx.ellipse(-10, -10, 8, 18, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(-14, -16, 10, 4);
  ctx.fillRect(-12, -8, 10, 4);
  ctx.restore();

  // Grey Body
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.roundRect(-16, -5, 32, 27, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.arc(0, -16, 17, 0, Math.PI * 2);
  ctx.fill();

  // Dark Bandit Eye Mask
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-7, -16, 7, 5, -0.15, 0, Math.PI * 2);
  ctx.ellipse(7, -16, 7, 5, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Shiny Eyes inside mask
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -16, 2.8, 0, Math.PI * 2);
  ctx.arc(7, -16, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-6.5, -16, 1.5, 0, Math.PI * 2);
  ctx.arc(7.5, -16, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.arc(-13, -30, 5, 0, Math.PI * 2);
  ctx.arc(13, -30, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFCAD4';
  ctx.beginPath();
  ctx.arc(-13, -30, 2.5, 0, Math.PI * 2);
  ctx.arc(13, -30, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Cute Cookie in paws
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.arc(0, 5, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.arc(-2, 4, 1, 0, Math.PI * 2);
  ctx.arc(2, 6, 1, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuteShiba(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Curly Tail
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(-15, 2, 7, 0, Math.PI * 2);
  ctx.fill();

  // Body in Blue Sweater
  ctx.fillStyle = '#3B82F6';
  ctx.beginPath();
  ctx.roundRect(-16, -5, 32, 27, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(0, -17, 17, 0, Math.PI * 2);
  ctx.fill();

  // White Cheeks
  ctx.fillStyle = '#FFF8F0';
  ctx.beginPath();
  ctx.ellipse(-7, -12, 7, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -12, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Triangular Shiba Ears
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(-15, -26); ctx.lineTo(-7, -35); ctx.lineTo(-3, -24); ctx.fill();
  ctx.moveTo(15, -26); ctx.lineTo(7, -35); ctx.lineTo(3, -24); ctx.fill();

  // Happy Eyes
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-6, -18, 3, 0, Math.PI * 2);
  ctx.arc(6, -18, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -20, 1.2, 0, Math.PI * 2);
  ctx.arc(5, -20, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Cute Black Nose & Mouth
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(0, -14, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuteDragon(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Flapping Wings
  const wingAngle = isJumping ? 0.5 : Math.sin(Date.now() / 120) * 0.2;
  ctx.save();
  ctx.translate(-14, -8);
  ctx.rotate(-wingAngle);
  ctx.fillStyle = '#A855F7';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-16, -12); ctx.lineTo(-8, 8); ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(14, -8);
  ctx.rotate(wingAngle);
  ctx.fillStyle = '#A855F7';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(16, -12); ctx.lineTo(8, 8); ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Lavender Dragon Body
  ctx.fillStyle = '#C084FC';
  ctx.beginPath();
  ctx.roundRect(-16, -6, 32, 28, 12);
  ctx.fill();

  // Yellow Belly Scales
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.ellipse(0, 8, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#C084FC';
  ctx.beginPath();
  ctx.arc(0, -17, 17, 0, Math.PI * 2);
  ctx.fill();

  // Cute Little Horns
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(-9, -28); ctx.lineTo(-5, -36); ctx.lineTo(-2, -28); ctx.fill();
  ctx.moveTo(9, -28); ctx.lineTo(5, -36); ctx.lineTo(2, -28); ctx.fill();

  // Big Shiny Eyes
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(-6, -17, 3.5, 0, Math.PI * 2);
  ctx.arc(6, -17, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-7, -19, 1.4, 0, Math.PI * 2);
  ctx.arc(5, -19, 1.4, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuteCapybara(ctx: CanvasRenderingContext2D, vy: number) {
  const isJumping = vy < 0;

  // Capybara Brown Body
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.roundRect(-18, -10, 36, 32, 14);
  ctx.fill();

  // Cute Rounded Ears
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.arc(-14, -20, 4.5, 0, Math.PI * 2);
  ctx.arc(14, -20, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Calm Closed / Relaxed Eyes
  ctx.strokeStyle = '#451A03';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-7, -14, 3, Math.PI * 0.2, Math.PI * 0.8);
  ctx.arc(7, -14, 3, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();

  // Nose / Muzzle
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(0, -8, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#451A03';
  ctx.beginPath();
  ctx.arc(-2.5, -9, 1.5, 0, Math.PI * 2);
  ctx.arc(2.5, -9, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Yuzu Lemon sitting on head 
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.ellipse(0, -25, 7, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#15803D'; // leaf
  ctx.beginPath();
  ctx.ellipse(2, -31, 3, 1.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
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
