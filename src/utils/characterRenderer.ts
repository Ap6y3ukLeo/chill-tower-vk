import { CharacterId } from '../types';

// Unified Flat 2.5D / Tactile Vector renderer for all 12 Chill Tower characters.
// Crisp #151828 contours, warm studio highlights, iconic accessories & lively vy/time secondary motion.

const INK = '#151828';

// 1. LO-FI MASCOT CAT — Cream cat in coral knit sweater, navy-gold studio headphones, twitching ears & striped tail
function drawCuteCat(ctx: CanvasRenderingContext2D, vy: number) {
  const earTilt = Math.max(-0.18, Math.min(0.22, vy * 0.02));
  const tailSwing = Math.sin(Date.now() * 0.007) * 0.22 + Math.max(-0.25, Math.min(0.25, vy * 0.02));

  // Swinging striped tail behind
  ctx.save();
  ctx.translate(-12, 12);
  ctx.rotate(-0.35 + tailSwing);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-11, 2, -13, -8);
  ctx.stroke();
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(-9, -2);
  ctx.moveTo(-12, -5);
  ctx.lineTo(-13, -7.5);
  ctx.stroke();
  ctx.restore();

  // Cozy coral knit sweater body
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-14.5, 2, 29, 18.5, [9, 9, 10, 10]);
  ctx.fill();
  ctx.stroke();

  // Knit sweater collar & subtle ribbing lines
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.roundRect(-8, 1.5, 16, 4.5, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(21, 24, 40, 0.22)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-8, 15);
  ctx.lineTo(8, 15);
  ctx.stroke();

  // Cute sneakers / paws
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21, 5.4, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 5.4, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pointy cat ears with pink inner triangle
  [-10.5, 10.5].forEach((ex, i) => {
    ctx.save();
    ctx.translate(ex, -14);
    ctx.rotate((i === 0 ? -1 : 1) * (0.12 - earTilt));
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-5.5, 2);
    ctx.lineTo(0, -10);
    ctx.lineTo(5.5, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F9A8D4';
    ctx.beginPath();
    ctx.moveTo(-2.6, 0.5);
    ctx.lineTo(0, -5.8);
    ctx.lineTo(2.6, 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Plump cream cat head
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -6.5, 16, 13.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forehead ginger tabby stripes
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.roundRect(-1.5, -18.5, 3, 5.5, 1.5);
  ctx.roundRect(-5.8, -17.5, 2.5, 4.2, 1.2);
  ctx.roundRect(3.3, -17.5, 2.5, 4.2, 1.2);
  ctx.fill();

  // Studio Headphones headband & navy-gold earcups
  ctx.strokeStyle = '#2A304C';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, -7.5, 16.5, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  [-15.8, 15.8].forEach((hx) => {
    ctx.fillStyle = '#2A304C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(hx - 3.4, -11.5, 6.8, 10.5, 3.2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.arc(hx, -6.2, 1.9, 0, Math.PI * 2);
    ctx.fill();
  });

  // Blush, sparkling eyes, tiny nose, ":3" smile & whiskers
  ctx.fillStyle = 'rgba(244, 114, 182, 0.42)';
  ctx.beginPath();
  ctx.ellipse(-9, -3.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(9, -3.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  [-5.8, 5.8].forEach((ex) => {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex, -6.8, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.9, -7.8, 1.05, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#F472B6';
  ctx.beginPath();
  ctx.moveTo(-2, -4.5);
  ctx.lineTo(2, -4.5);
  ctx.lineTo(0, -2.5);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-2.1, -1.6, 2.1, 0, Math.PI * 0.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2.1, -1.6, 2.1, Math.PI * 0.1, Math.PI);
  ctx.stroke();

  // Crisp whiskers
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-11, -5.5);
  ctx.lineTo(-15, -6.2);
  ctx.moveTo(-11, -3.2);
  ctx.lineTo(-15, -2.5);
  ctx.moveTo(11, -5.5);
  ctx.lineTo(15, -6.2);
  ctx.moveTo(11, -3.2);
  ctx.lineTo(15, -2.5);
  ctx.stroke();
}

// 2. AUTUMN LO-FI FOX — Fluffy white-tipped tail, mustard windbreaker, sharp fox ears & sly cozy grin
function drawCuteFox(ctx: CanvasRenderingContext2D, vy: number) {
  const tailWag = Math.sin(Date.now() * 0.008) * 0.18 + Math.max(-0.25, Math.min(0.28, vy * 0.025));

  // Big plush fox tail with cream tip
  ctx.save();
  ctx.translate(-11, 12);
  ctx.rotate(-0.35 + tailWag);
  ctx.fillStyle = '#EA580C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(-8, 1, 12, 6.4, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.ellipse(-15, 2.5, 5.2, 4.2, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Mustard windbreaker jacket body
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-14.5, 2, 29, 18.5, [8, 8, 9, 9]);
  ctx.fill();
  ctx.stroke();

  // Fluffy cream jacket collar + vinyl pin
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.roundRect(-11, 0.5, 22, 6, 3.5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#2A304C';
  ctx.beginPath();
  ctx.arc(7, 11, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FF7E6B';
  ctx.beginPath();
  ctx.arc(7, 11, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Dark fox boots
  ctx.fillStyle = '#1E293B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7, 21, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 5.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tall sharp fox ears with dark tips
  [-11, 11].forEach((ex, i) => {
    ctx.fillStyle = '#EA580C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(ex - 5.5, -11);
    ctx.lineTo(ex + (i === 0 ? -4 : 4), -25);
    ctx.lineTo(ex + 5.5, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dark ear tip
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(ex + (i === 0 ? -4 : 4), -25);
    ctx.lineTo(ex + (i === 0 ? -5 : 1), -19.5);
    ctx.lineTo(ex + (i === 0 ? -0.5 : 5), -20);
    ctx.closePath();
    ctx.fill();

    // Cream inner fur
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(ex - 2.2, -13);
    ctx.lineTo(ex + (i === 0 ? -1.8 : 1.8), -19);
    ctx.lineTo(ex + 2.2, -13.5);
    ctx.closePath();
    ctx.fill();
  });

  // Fox head
  ctx.fillStyle = '#F97316';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -6.5, 16.5, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Swept white fox cheeks
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.moveTo(-16, -5);
  ctx.quadraticCurveTo(-8, -7, 0, -2);
  ctx.quadraticCurveTo(8, -7, 16, -5);
  ctx.quadraticCurveTo(13, 5, 0, 6);
  ctx.quadraticCurveTo(-13, 5, -16, -5);
  ctx.closePath();
  ctx.fill();

  // Sly sparkling eyes + dark button nose + smirk
  [-6, 6].forEach((ex) => {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex, -7.2, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.8, -8.2, 1.0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(0, -3.2, 2.6, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -1.8, 3.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

// 3. ZEN PANDA — Sky-blue oversized sweatshirt, classic eye patches, blushing cheeks & swaying bamboo sprig
function drawCutePanda(ctx: CanvasRenderingContext2D, vy: number) {
  const sprigSway = Math.sin(Date.now() * 0.006) * 0.12 + Math.max(-0.15, Math.min(0.15, vy * 0.015));

  // Sky-blue cozy sweatshirt
  ctx.fillStyle = '#38BDF8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-15.5, 2, 31, 18.5, [10, 10, 10, 10]);
  ctx.fill();
  ctx.stroke();

  // White cloud emblem on sweatshirt
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.arc(-3, 12, 3.5, 0, Math.PI * 2);
  ctx.arc(1.5, 11, 4.2, 0, Math.PI * 2);
  ctx.arc(5.5, 12.2, 3, 0, Math.PI * 2);
  ctx.fill();

  // Cute round black panda paws
  ctx.fillStyle = '#1E293B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-7.5, 21, 5.6, 3.4, 0, 0, Math.PI * 2);
  ctx.ellipse(7.5, 21, 5.6, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Iconic round black panda ears
  [-12.5, 12.5].forEach((ex) => {
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.arc(ex, -16.5, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Round snow-white panda head
  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, -6.5, 16.8, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft tilted black panda eye patches
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(-6.8, -6.8, 5.4, 4.4, -0.28, 0, Math.PI * 2);
  ctx.ellipse(6.8, -6.8, 5.4, 4.4, 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Bright expressive eyes inside patches
  [-6.4, 6.4].forEach((ex) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex, -7.2, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(ex + 0.6, -6.4, 0.85, 0, Math.PI * 2);
    ctx.fill();
  });

  // Rosy cheeks + button nose + happy mouth
  ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-10.5, -2.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(10.5, -2.5, 3.4, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(0, -3.5, 2.8, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cute swaying bamboo sprig in mouth
  ctx.save();
  ctx.translate(4, -1.5);
  ctx.rotate(0.25 + sprigSway);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(13, 3);
  ctx.stroke();
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = '#34D399';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(11, -1.2, 4.5, 2.2, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// 4. NIGHT SCHOLAR OWL — Flapping feathered wings, golden spectacles, cozy beret & speckled cream belly
function drawCuteOwl(ctx: CanvasRenderingContext2D, vy: number) {
  const wingFlap = Math.max(-0.55, Math.min(0.5, vy * 0.045));

  // Animated feathered wings
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.translate(dir * 14, 2);
    ctx.rotate(dir * (0.35 + wingFlap));
    ctx.fillStyle = '#6D4C41';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(dir * 4, 3, 5.5, 10.5, dir * -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Golden little talons
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-6.5, 21, 5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(6.5, 21, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Plump cocoa owl body
  ctx.fillStyle = '#8D6E63';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 1.5, 16.2, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream belly with tiny feather chevrons
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.ellipse(0, 8, 11.2, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#A1887F';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  [-5, 0, 5].forEach((fx) => {
    ctx.beginPath();
    ctx.arc(fx, 6.5, 2.2, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  });
  [-2.5, 2.5].forEach((fx) => {
    ctx.beginPath();
    ctx.arc(fx, 11.5, 2.2, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  });

  // Ear feather tufts
  [-11, 11].forEach((tx, i) => {
    ctx.fillStyle = '#6D4C41';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(tx - 3, -14);
    ctx.lineTo(tx + (i === 0 ? -5 : 5), -22);
    ctx.lineTo(tx + 3, -15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Large bright cream facial discs + golden scholar spectacles
  [-6.2, 6.2].forEach((gx) => {
    ctx.fillStyle = '#FFFDF5';
    ctx.strokeStyle = '#FFBE2E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(gx, -7, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Big wise eyes
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(gx, -7, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx - 1, -8.2, 1.15, 0, Math.PI * 2);
    ctx.fill();
  });

  // Spectacle bridge + golden diamond beak
  ctx.strokeStyle = '#FFBE2E';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-0.5, -7);
  ctx.lineTo(0.5, -7);
  ctx.stroke();

  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-3.4, -3);
  ctx.lineTo(3.4, -3);
  ctx.lineTo(0, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stylish emerald scholar beret tilted on head
  ctx.fillStyle = '#34D399';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(2, -18.5, 11.5, 4.8, 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, -23);
  ctx.lineTo(6, -26);
  ctx.stroke();
}

// 5. MATCHA TEA SPIRIT — Studio Ghibli-style floating cyan-mint wisp, golden teacup hat with rising steam & floating leaves
function drawCuteSpirit(ctx: CanvasRenderingContext2D, vy: number) {
  const t = Date.now() * 0.005;
  const wave = Math.sin(t) * 2.5;
  const tailLag = Math.max(-4, Math.min(6, vy * 0.35));

  // Soft outer luminous aura
  ctx.fillStyle = 'rgba(125, 211, 252, 0.22)';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  // Flowing wavy ghost-wisp body with thick crisp contour
  ctx.fillStyle = '#A7F3D0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.bezierCurveTo(-17, -14, -9, -19, 0, -19);
  ctx.bezierCurveTo(9, -19, 17, -14, 16, 4);
  ctx.quadraticCurveTo(16, 15, 10, 19 + tailLag * 0.5);
  ctx.quadraticCurveTo(5, 15 + wave, 0, 21 + tailLag);
  ctx.quadraticCurveTo(-5, 15 - wave, -10, 19 + tailLag * 0.5);
  ctx.quadraticCurveTo(-16, 15, -16, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner soft pastel cyan core highlight
  ctx.fillStyle = '#ECFEFF';
  ctx.beginPath();
  ctx.ellipse(0, -3, 11, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cute tiny floating arms
  ctx.fillStyle = '#A7F3D0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.ellipse(-16, 2 + wave * 0.4, 4.5, 3, -0.3, 0, Math.PI * 2);
  ctx.ellipse(16, 2 - wave * 0.4, 4.5, 3, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Gentle happy eyes + rosy blush + tiny serene smile
  ctx.fillStyle = 'rgba(244, 114, 182, 0.42)';
  ctx.beginPath();
  ctx.ellipse(-8.5, -2, 3.2, 1.8, 0, 0, Math.PI * 2);
  ctx.ellipse(8.5, -2, 3.2, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  [-5.5, 5.5].forEach((ex) => {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex, -5.5, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.8, -6.5, 1.0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -2.5, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Tiny golden teacup balanced on head + animated steam
  ctx.fillStyle = '#FFBE2E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-7, -25, 14, 8.5, [2, 2, 5, 5]);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(7, -21, 3, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  ctx.strokeStyle = '#FFFDF5';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-2.5, -27);
  ctx.quadraticCurveTo(-4 + Math.sin(t * 1.4) * 2, -31, -2, -34);
  ctx.moveTo(2.5, -27);
  ctx.quadraticCurveTo(4 + Math.cos(t * 1.4) * 2, -31, 2, -34);
  ctx.stroke();
}

// 6. LO-FI CHIBI GIRL — Flowing lavender bob hair, cat-ear neon headphones, cozy navy cardigan & bow
function drawCuteChibi(ctx: CanvasRenderingContext2D, vy: number) {
  const hairBounce = Math.max(-3, Math.min(4, vy * 0.25));

  // Back flowing lavender hair silhouette
  ctx.fillStyle = '#9333EA';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-17, -14, 34, 24 + hairBounce * 0.5, [15, 15, 10, 10]);
  ctx.fill();
  ctx.stroke();

  // Cozy navy cardigan & cream shirt with golden ribbon bow
  ctx.fillStyle = '#2A304C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.roundRect(-13, 3, 26, 17, [7, 7, 8, 8]);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.moveTo(-5, 3);
  ctx.lineTo(0, 11);
  ctx.lineTo(5, 3);
  ctx.closePath();
  ctx.fill();

  // Coral bow tie
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.lineTo(-5, 5.5);
  ctx.lineTo(-5, 10.5);
  ctx.closePath();
  ctx.moveTo(0, 8);
  ctx.lineTo(5, 5.5);
  ctx.lineTo(5, 10.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute boots
  ctx.fillStyle = '#FF7E6B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-6, 21, 4.8, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(6, 21, 4.8, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Chibi face
  ctx.fillStyle = '#FFE4D6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.ellipse(0, -6.5, 13.5, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Front lavender anime bangs + side locks
  ctx.fillStyle = '#C084FC';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-14, -8);
  ctx.quadraticCurveTo(-14, -20, 0, -20);
  ctx.quadraticCurveTo(14, -20, 14, -8);
  ctx.lineTo(9, -11);
  ctx.lineTo(5, -7.5);
  ctx.lineTo(1, -11.5);
  ctx.lineTo(-4, -7.5);
  ctx.lineTo(-9, -11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Big glossy anime eyes with dual catchlights + rosy cheeks
  ctx.fillStyle = 'rgba(244, 114, 182, 0.42)';
  ctx.beginPath();
  ctx.ellipse(-8, -3, 2.8, 1.6, 0, 0, Math.PI * 2);
  ctx.ellipse(8, -3, 2.8, 1.6, 0, 0, Math.PI * 2);
  ctx.fill();

  [-5.2, 5.2].forEach((ex) => {
    ctx.fillStyle = '#2A304C';
    ctx.beginPath();
    ctx.ellipse(ex, -5.8, 2.8, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#C084FC';
    ctx.beginPath();
    ctx.arc(ex, -4.6, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 0.9, -7.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
  });

  // Happy smile
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -2.5, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Cat-ear neon headphones on top!
  ctx.strokeStyle = '#FF7E6B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -7.5, 16, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  [-9.5, 9.5].forEach((cx) => {
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 4, -20);
    ctx.lineTo(cx, -27.5);
    ctx.lineTo(cx + 4, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.arc(cx, -22.5, 1.4, 0, Math.PI * 2);
    ctx.fill();
  });
  [-15.2, 15.2].forEach((hx) => {
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(hx - 3.2, -10.5, 6.4, 9.5, 3);
    ctx.fill();
    ctx.stroke();
  });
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
