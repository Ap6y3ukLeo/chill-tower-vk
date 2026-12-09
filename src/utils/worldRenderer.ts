import { Hazard, ItemType, Platform } from '../types';

const INK = '#151828';

export interface EndlessLocationDef {
  id: number;
  startHeight: number;
  nameRu: string;
  nameEn: string;
  accent: string;
}

export const LOCATION_CYCLE_HEIGHT = 3800;

export const ENDLESS_LOCATIONS: EndlessLocationDef[] = [
  { id: 0, startHeight: 0, nameRu: 'Тёплый рассвет', nameEn: 'Warm Dawn', accent: '#FFBE2E' },
  { id: 1, startHeight: 500, nameRu: 'Ясное небо', nameEn: 'Clear Sky', accent: '#38BDF8' },
  { id: 2, startHeight: 1000, nameRu: 'Сакуровый ветер', nameEn: 'Sakura Breeze', accent: '#F472B6' },
  { id: 3, startHeight: 1500, nameRu: 'Золотой закат', nameEn: 'Golden Sunset', accent: '#FF7E6B' },
  { id: 4, startHeight: 2000, nameRu: 'Неоновый дождь', nameEn: 'Neon Rain', accent: '#60A5FA' },
  { id: 5, startHeight: 2600, nameRu: 'Северное сияние', nameEn: 'Aurora Sky', accent: '#34D399' },
  { id: 6, startHeight: 3200, nameRu: 'Глубокий космос', nameEn: 'Deep Space', accent: '#C084FC' },
];

export function getLocationProgress(altitudeMeters: number): {
  index: number;
  loop: number;
  current: EndlessLocationDef;
  next: EndlessLocationDef;
  pctToNext: number;
  nextMilestoneHeight: number;
} {
  const safeAlt = Math.max(0, altitudeMeters);
  const loop = Math.floor(safeAlt / LOCATION_CYCLE_HEIGHT) + 1;
  const localAlt = safeAlt % LOCATION_CYCLE_HEIGHT;

  let index = 0;
  for (let i = ENDLESS_LOCATIONS.length - 1; i >= 0; i--) {
    if (localAlt >= ENDLESS_LOCATIONS[i].startHeight) {
      index = i;
      break;
    }
  }

  const current = ENDLESS_LOCATIONS[index];
  const nextIndex = (index + 1) % ENDLESS_LOCATIONS.length;
  const next = ENDLESS_LOCATIONS[nextIndex];
  const spanEnd = nextIndex === 0 ? LOCATION_CYCLE_HEIGHT : next.startHeight;
  const span = Math.max(1, spanEnd - current.startHeight);
  const pctToNext = Math.min(100, Math.max(0, ((localAlt - current.startHeight) / span) * 100));
  const nextMilestoneHeight = (loop - 1) * LOCATION_CYCLE_HEIGHT + spanEnd;

  return { index, loop, current, next, pctToNext, nextMilestoneHeight };
}

// 7 Calm, Low-Contrast Atmospheric Palettes (Endless Cycling)
interface AtmospherePalette {
  top: [number, number, number];
  mid: [number, number, number];
  bot: [number, number, number];
  farHill: string;
  midHill: string;
  cloud: string;
  starAlpha: number;
  effect: 'none' | 'sakura' | 'city' | 'aurora' | 'space';
}

const PALETTES: AtmospherePalette[] = [
  // 0: Warm Dawn (0..500m)
  {
    top: [92, 103, 148],
    mid: [173, 142, 162],
    bot: [232, 182, 160],
    farHill: 'rgba(65, 62, 102, 0.36)',
    midHill: 'rgba(46, 48, 82, 0.48)',
    cloud: 'rgba(255, 238, 226, 0.34)',
    starAlpha: 0.12,
    effect: 'none',
  },
  // 1: Clear Day Sky (500..1000m)
  {
    top: [68, 126, 180],
    mid: [120, 178, 216],
    bot: [190, 222, 236],
    farHill: 'rgba(68, 112, 152, 0.26)',
    midHill: 'rgba(52, 92, 130, 0.36)',
    cloud: 'rgba(255, 255, 255, 0.44)',
    starAlpha: 0.0,
    effect: 'none',
  },
  // 2: Sakura Breeze (1000..1500m)
  {
    top: [132, 106, 162],
    mid: [208, 148, 178],
    bot: [244, 198, 206],
    farHill: 'rgba(104, 72, 124, 0.28)',
    midHill: 'rgba(84, 56, 104, 0.38)',
    cloud: 'rgba(255, 236, 244, 0.38)',
    starAlpha: 0.08,
    effect: 'sakura',
  },
  // 3: Golden Sunset (1500..2000m)
  {
    top: [62, 54, 104],
    mid: [152, 90, 122],
    bot: [224, 136, 112],
    farHill: 'rgba(56, 38, 78, 0.38)',
    midHill: 'rgba(38, 28, 60, 0.5)',
    cloud: 'rgba(255, 206, 186, 0.28)',
    starAlpha: 0.32,
    effect: 'none',
  },
  // 4: Neon Rain City (2000..2600m)
  {
    top: [26, 32, 68],
    mid: [42, 54, 98],
    bot: [62, 74, 124],
    farHill: 'rgba(20, 24, 52, 0.52)',
    midHill: 'rgba(14, 18, 40, 0.62)',
    cloud: 'rgba(125, 211, 252, 0.16)',
    starAlpha: 0.38,
    effect: 'city',
  },
  // 5: Aurora Borealis (2600..3200m)
  {
    top: [18, 30, 58],
    mid: [26, 56, 86],
    bot: [42, 86, 102],
    farHill: 'rgba(16, 28, 48, 0.45)',
    midHill: 'rgba(12, 22, 40, 0.55)',
    cloud: 'rgba(110, 231, 183, 0.14)',
    starAlpha: 0.68,
    effect: 'aurora',
  },
  // 6: Deep Space (3200..3800m, then cycles smoothly back to Dawn!)
  {
    top: [19, 22, 46],
    mid: [34, 38, 74],
    bot: [58, 48, 94],
    farHill: 'rgba(24, 28, 58, 0.45)',
    midHill: 'rgba(18, 20, 44, 0.55)',
    cloud: 'rgba(167, 139, 250, 0.14)',
    starAlpha: 0.88,
    effect: 'space',
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function rgbStr(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r},${g},${b})`;
}

/**
 * Multi-layer low-contrast parallax background (3+ depth layers + drifting dust motes)
 * Drawn in SCREEN SPACE before camera transform so parallax speeds are exact.
 */
export function drawParallaxAtmosphere(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraY: number,
  altitudeMeters: number,
  now: number
): void {
  const loc = getLocationProgress(altitudeMeters);
  const pIdx = loc.index;
  const nextIdx = (pIdx + 1) % PALETTES.length;
  // Smooth blend during the last 22% of each location
  const blend = loc.pctToNext > 78 ? (loc.pctToNext - 78) / 22 : 0;

  const pA = PALETTES[pIdx];
  const pB = PALETTES[nextIdx];

  // 1. Calm Sky Gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, rgbStr(pA.top, pB.top, blend));
  grad.addColorStop(0.55, rgbStr(pA.mid, pB.mid, blend));
  grad.addColorStop(1, rgbStr(pA.bot, pB.bot, blend));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // 2. Celestial Body (Soft Sun / Moon / Ringed Planet — Layer 0: 0.03x parallax)
  const celestialY = ((height * 0.24 - cameraY * 0.03) % (height * 1.4) + height * 1.4) % (height * 1.4) - height * 0.2;
  const celestialX = width * 0.74;
  ctx.save();
  if (pA.effect === 'space') {
    ctx.fillStyle = 'rgba(255, 202, 212, 0.16)';
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 202, 212, 0.28)';
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(celestialX, celestialY, 56, 13, -0.25, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(255, 244, 224, 0.14)';
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 248, 232, 0.28)';
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, 38, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2.5 Special Atmospheric Signature Layers (Aurora Ribbons / Neon City Skyline / Sakura Petals)
  if (pA.effect === 'aurora' || pB.effect === 'aurora') {
    const auroraAlpha = pA.effect === 'aurora' ? 1 - blend : blend;
    ctx.save();
    ctx.globalAlpha = 0.28 * auroraAlpha;
    for (let band = 0; band < 3; band++) {
      ctx.strokeStyle = band === 0 ? '#34D399' : band === 1 ? '#38BDF8' : '#C084FC';
      ctx.lineWidth = 24 - band * 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const baseY = height * (0.22 + band * 0.12);
      for (let x = -20; x <= width + 20; x += 40) {
        const wave = Math.sin(x * 0.012 + now * 0.0012 + band * 1.4) * 28;
        if (x === -20) ctx.moveTo(x, baseY + wave);
        else ctx.lineTo(x, baseY + wave);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  if (pA.effect === 'city' || pB.effect === 'city') {
    const cityAlpha = pA.effect === 'city' ? 1 - blend : blend;
    ctx.save();
    ctx.globalAlpha = 0.42 * cityAlpha;
    const bCount = Math.ceil(width / 46) + 1;
    for (let i = 0; i < bCount; i++) {
      const bw = 34 + (i % 3) * 10;
      const bh = 75 + ((i * 53) % 110);
      const bx = i * 44 - 8;
      const by = height - bh;
      ctx.fillStyle = '#151934';
      ctx.fillRect(bx, by, bw, bh + 10);
      // Soft glowing city windows
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 190, 46, 0.55)' : 'rgba(56, 189, 248, 0.55)';
      for (let wy = by + 12; wy < height - 16; wy += 16) {
        for (let wx = bx + 6; wx < bx + bw - 8; wx += 10) {
          if ((wx + wy + i) % 3 !== 0) {
            ctx.fillRect(wx, wy, 4, 6);
          }
        }
      }
    }
    ctx.restore();
  }

  if (pA.effect === 'sakura' || pB.effect === 'sakura') {
    const sakAlpha = pA.effect === 'sakura' ? 1 - blend : blend;
    ctx.save();
    ctx.globalAlpha = 0.55 * sakAlpha;
    ctx.fillStyle = '#FBCFE8';
    for (let i = 0; i < 16; i++) {
      const px = ((i * 83 + now * 0.025 + Math.sin(now * 0.002 + i) * 18) % (width + 40)) - 20;
      const py = (((i * 71 + now * 0.032) - cameraY * 0.35) % (height + 40) + (height + 40)) % (height + 40) - 20;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(now * 0.002 + i);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // 3. Stars (when visible in Dawn / Sunset / Space — Layer 1: 0.08x parallax)
  const starAlpha = lerp(pA.starAlpha, pB.starAlpha, blend);
  if (starAlpha > 0.03) {
    ctx.save();
    const starCount = pIdx >= 3 ? 58 : 26;
    const scrollStars = -cameraY * 0.08;
    for (let i = 0; i < starCount; i++) {
      const sx = ((i * 157.3) % 1) * width;
      const sy = (((i * 93.7) % height) + scrollStars % height + height) % height;
      const twinkle = 0.55 + Math.sin(now * 0.0025 + i * 1.7) * 0.45;
      const r = i % 5 === 0 ? 2.2 : 1.3;
      ctx.fillStyle = `rgba(255, 250, 240, ${(starAlpha * twinkle).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Far Mountain / Skyline Silhouette Layer (Layer 1: 0.14x parallax, visible low-to-mid altitude)
  const mountainFade = Math.max(0, 1 - altitudeMeters / 1600);
  if (mountainFade > 0.02) {
    ctx.save();
    ctx.globalAlpha = mountainFade;
    const baseY = height + Math.min(240, -cameraY * 0.12);
    ctx.fillStyle = pA.farHill;
    ctx.beginPath();
    ctx.moveTo(0, height + 20);
    for (let x = 0; x <= width + 60; x += 60) {
      const ridge = Math.sin(x * 0.012 + 0.8) * 38 + Math.cos(x * 0.027) * 20;
      ctx.lineTo(x, baseY - 125 + ridge);
    }
    ctx.lineTo(width, height + 20);
    ctx.closePath();
    ctx.fill();

    // Closer ridge (0.24x parallax)
    const midBaseY = height + Math.min(340, -cameraY * 0.22);
    ctx.fillStyle = pA.midHill;
    ctx.beginPath();
    ctx.moveTo(0, height + 20);
    for (let x = 0; x <= width + 50; x += 50) {
      const ridge = Math.sin(x * 0.018 + 2.4) * 26 + Math.cos(x * 0.04) * 12;
      ctx.lineTo(x, midBaseY - 68 + ridge);
    }
    ctx.lineTo(width, height + 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 5. Drifting Layered Clouds (Layer 2: 0.26x & Layer 3: 0.44x parallax)
  ctx.save();
  ctx.fillStyle = pA.cloud;
  const cloudDrift = now * 0.008;
  for (let i = 0; i < 6; i++) {
    const isNear = i >= 3;
    const speed = isNear ? 0.42 : 0.22;
    const scale = isNear ? 1.05 : 0.72;
    const cx = (((i * 193 + cloudDrift * (isNear ? 1.4 : 0.7)) % (width + 180)) - 90);
    const cy = ((((i * 165) - cameraY * speed) % (height + 160)) + height + 160) % (height + 160) - 80;

    ctx.beginPath();
    ctx.roundRect(cx - 42 * scale, cy, 84 * scale, 22 * scale, 11 * scale);
    ctx.arc(cx - 16 * scale, cy, 18 * scale, 0, Math.PI * 2);
    ctx.arc(cx + 12 * scale, cy - 4 * scale, 22 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 6. Soft Floating Ambient Dust / Light Motes (Layer 3: 0.52x parallax)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 248, 232, 0.26)';
  for (let i = 0; i < 14; i++) {
    const mx = ((i * 97.3 + Math.sin(now * 0.0008 + i) * 22) % width + width) % width;
    const my = ((((i * 131.7) - cameraY * 0.52) % height) + height) % height;
    const r = 1.4 + (i % 3) * 0.6;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw Notes (3 tiers: +1 Amber, +5 Silver-Cyan Double, +15 Royal Gold Winged Crown)
 * and Power-Up Artifacts (Shield, Espresso Coffee, Magnet, Rocket, Hourglass)
 * with thick Flat 2.5D dark ink stroke, highlights, levitation and shine sweep.
 */
export function drawCollectibleItem(
  ctx: CanvasRenderingContext2D,
  type: ItemType,
  x: number,
  y: number,
  now: number
): void {
  const bob = Math.sin(now * 0.0055 + x * 0.03) * 4.5;
  const pulse = 1 + Math.sin(now * 0.007 + y * 0.02) * 0.08;
  const cy = y + bob;

  ctx.save();
  ctx.translate(x, cy);

  if (type === 'note' || type === 'badge') {
    // TIER 1: Amber-Gold Single Note (+1)
    ctx.fillStyle = 'rgba(255, 190, 46, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 15 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 243, 176, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 0, 10.5 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Stem + flag with thick dark ink contour
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(2, 5);
    ctx.lineTo(2, -9);
    ctx.quadraticCurveTo(9, -8, 10, -2);
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-2.5, 6, 7.2, 5.4, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Inner gold body
    ctx.strokeStyle = '#FFBE2E';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(2, 5);
    ctx.lineTo(2, -9);
    ctx.quadraticCurveTo(9, -8, 10, -2);
    ctx.stroke();

    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.ellipse(-2.5, 6, 5.2, 3.6, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight + periodic shine sweep
    ctx.fillStyle = '#FFF9DB';
    ctx.beginPath();
    ctx.ellipse(-4, 4.8, 2.2, 1.1, -0.3, 0, Math.PI * 2);
    ctx.fill();

    const shinePhase = (now * 0.002 + x * 0.01) % 2.4;
    if (shinePhase < 0.45) {
      const sx = -8 + (shinePhase / 0.45) * 18;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, -10);
      ctx.lineTo(sx - 4, 9);
      ctx.stroke();
    }
  } else if (type === 'note_silver') {
    // TIER 2: Silver-Cyan Double Eighth Note (+5)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.beginPath();
    ctx.arc(0, 0, 18 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.lineTo(-4, -9);
    ctx.lineTo(9, -11.5);
    ctx.lineTo(9, 3.5);
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-7.5, 7, 6.2, 4.6, -0.25, 0, Math.PI * 2);
    ctx.ellipse(5.5, 4.5, 6.2, 4.6, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.lineTo(-4, -9);
    ctx.lineTo(9, -11.5);
    ctx.lineTo(9, 3.5);
    ctx.stroke();

    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath();
    ctx.ellipse(-7.5, 7, 4.3, 3.0, -0.25, 0, Math.PI * 2);
    ctx.ellipse(5.5, 4.5, 4.3, 3.0, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Small +5 sparkle
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(10, -13, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'note_gold') {
    // TIER 3: Royal Winged Gold Note with Crown (+15)
    ctx.fillStyle = 'rgba(255, 190, 46, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, 22 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Animated mini wings
    const flap = Math.sin(now * 0.015) * 0.25;
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(dir * 10, -2);
      ctx.rotate(dir * (0.2 + flap));
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(dir * 6, 0, 7.5, 4, dir * -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Gold double note core
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(2, 6);
    ctx.lineTo(2, -9);
    ctx.quadraticCurveTo(10, -8, 11, -1);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-2.5, 7, 7.8, 5.8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(2, 6);
    ctx.lineTo(2, -9);
    ctx.quadraticCurveTo(10, -8, 11, -1);
    ctx.stroke();
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.ellipse(-2.5, 7, 5.6, 3.9, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Tiny royal crown on top
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -12);
    ctx.lineTo(-4, -18);
    ctx.lineTo(0, -14.5);
    ctx.lineTo(4, -18);
    ctx.lineTo(6, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (type === 'shield') {
    // Energy Shield Artifact with Rune
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 19 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(11, -8.5);
    ctx.lineTo(11, 1);
    ctx.quadraticCurveTo(11, 10, 0, 14);
    ctx.quadraticCurveTo(-11, 10, -11, 1);
    ctx.lineTo(-11, -8.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner glowing rune diamond
    ctx.fillStyle = '#E0F2FE';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5, 0);
    ctx.lineTo(0, 7);
    ctx.lineTo(-5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (type === 'coffee') {
    // Steaming Espresso Mug with Lightning Bolt
    ctx.fillStyle = 'rgba(249, 115, 22, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 19 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Mug handle
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(9, 1, 5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Mug body
    ctx.fillStyle = '#D97706';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-10, -7, 19, 18, [3, 3, 7, 7]);
    ctx.fill();
    ctx.stroke();

    // Lightning bolt emblem
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(1, -4);
    ctx.lineTo(-3, 2);
    ctx.lineTo(0, 2);
    ctx.lineTo(-2, 8);
    ctx.lineTo(4, 0.5);
    ctx.lineTo(1, 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rising animated steam wisps
    const st = (now * 0.005) % (Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -10);
    ctx.quadraticCurveTo(-6 + Math.sin(st) * 2, -14, -4, -17);
    ctx.moveTo(3, -10);
    ctx.quadraticCurveTo(5 + Math.cos(st) * 2, -14, 3, -17);
    ctx.stroke();
  } else if (type === 'magnet') {
    // Horseshoe Magnet Artifact
    ctx.fillStyle = 'rgba(192, 132, 252, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 18 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 9;
    ctx.lineCap = 'butt';
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.arc(0, 1, 8, Math.PI, 0, false);
    ctx.lineTo(8, 10);
    ctx.moveTo(-8, 1);
    ctx.lineTo(-8, 10);
    ctx.stroke();

    ctx.lineWidth = 5;
    ctx.strokeStyle = '#F43F5E';
    ctx.stroke();

    // Silver tips
    ctx.fillStyle = '#E2E8F0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.fillRect(-10.5, 6, 5, 5);
    ctx.strokeRect(-10.5, 6, 5, 5);
    ctx.fillRect(5.5, 6, 5, 5);
    ctx.strokeRect(5.5, 6, 5, 5);
  } else if (type === 'rocket') {
    // Retro Tactile Rocket
    ctx.fillStyle = 'rgba(255, 126, 107, 0.3)';
    ctx.beginPath();
    ctx.arc(0, 0, 19 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Flame
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.moveTo(-4, 9);
    ctx.lineTo(0, 16 + Math.sin(now * 0.03) * 2.5);
    ctx.lineTo(4, 9);
    ctx.closePath();
    ctx.fill();

    // Fins
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.lineTo(-12, 10);
    ctx.lineTo(-5, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 4);
    ctx.lineTo(12, 10);
    ctx.lineTo(5, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Body
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.quadraticCurveTo(8, -6, 6, 9);
    ctx.lineTo(-6, 9);
    ctx.quadraticCurveTo(-8, -6, 0, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Window
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(0, -2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (type === 'hourglass') {
    // Slow-Mo Hourglass
    ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 18 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#A7F3D0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-8, -11);
    ctx.lineTo(8, -11);
    ctx.lineTo(2, 0);
    ctx.lineTo(8, 11);
    ctx.lineTo(-8, 11);
    ctx.lineTo(-2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top & bottom caps
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(-10, -13, 20, 3.5);
    ctx.strokeRect(-10, -13, 20, 3.5);
    ctx.fillRect(-10, 9.5, 20, 3.5);
    ctx.strokeRect(-10, 9.5, 20, 3.5);
  }

  ctx.restore();
}

/**
 * Active Shield Energy Sphere with hexagonal grid lines & rotating rim specular
 */
export function drawActiveShieldSphere(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  now: number
): void {
  const r = 34 + Math.sin(now * 0.008) * 1.8;
  ctx.save();
  ctx.translate(cx, cy);

  // Translucent energy fill
  const grad = ctx.createRadialGradient(-8, -10, 4, 0, 0, r);
  grad.addColorStop(0, 'rgba(224, 242, 254, 0.08)');
  grad.addColorStop(0.7, 'rgba(56, 189, 248, 0.18)');
  grad.addColorStop(1, 'rgba(56, 189, 248, 0.48)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle rotating energy grid arcs inside sphere
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.save();
  ctx.rotate(now * 0.0012);
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.85, r * 0.36, 0, 0, Math.PI * 2);
  ctx.ellipse(0, 0, r * 0.36, r * 0.85, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Crisp outer rim + specular arc
  ctx.strokeStyle = '#7DD3FC';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, r - 3, -Math.PI * 0.78, -Math.PI * 0.42);
  ctx.stroke();

  ctx.restore();
}

/**
 * Circular radial timer ring around the player for active timed bonuses
 */
export function drawCircularBonusTimer(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  ratio: number,
  color: string,
  radius = 39
): void {
  const clamped = Math.max(0, Math.min(1, ratio));
  if (clamped <= 0) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(21, 24, 40, 0.5)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + clamped * Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Anime/Arcade Speed Lines along screen edges during Coffee Boost / Rocket Flight
 */
export function drawSpeedLinesOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity: number,
  now: number
): void {
  if (intensity <= 0.05) return;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 247, 214, ${(0.32 * intensity).toFixed(2)})`;
  ctx.lineCap = 'round';

  const count = 16;
  for (let i = 0; i < count; i++) {
    const isLeft = i % 2 === 0;
    const band = (i * 19) % 44;
    const x = isLeft ? 8 + band : width - 8 - band;
    const len = 65 + (i % 4) * 35;
    const y = (((now * 1.45 + i * 117) % (height + len)) - len);
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + len);
    ctx.stroke();
  }
  ctx.restore();
}


/**
 * Rich Flat 2.5D Tactile Vector textures for all 8 platform types + Golden Finish Podium.
 * Every platform has a crisp #151828 outline, 3D underside depth lip, and readable visual cues.
 */
export function drawTactilePlatform(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  now: number
): void {
  const { x, y, width: w, height: h } = p;
  const depth = 5;

  // Finish Golden Podium for Level Mode
  if (p.id === 'plat-finish') {
    ctx.save();
    // Soft golden aura behind podium
    ctx.fillStyle = 'rgba(255, 190, 46, 0.22)';
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 6, w + 12, h + depth + 12, 14);
    ctx.fill();

    // 3D Underside lip
    ctx.fillStyle = '#B45309';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h, 10);
    ctx.fill();
    ctx.stroke();

    // Golden top body
    ctx.fillStyle = '#FFBE2E';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    // Checkered racing strip across top half
    const sq = 10;
    const cols = Math.floor((w - 16) / sq);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 8, y + 4, cols * sq, 12, 4);
    ctx.clip();
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < 2; r++) {
        ctx.fillStyle = (c + r) % 2 === 0 ? '#FFFDF5' : '#151828';
        ctx.fillRect(x + 8 + c * sq, y + 4 + r * 6, sq, 6);
      }
    }
    ctx.restore();

    // Shine highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.roundRect(x + 10, y + h - 7, w - 20, 3, 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

  if (p.type === 'normal_vinyl') {
    // 3D dark underside lip
    ctx.fillStyle = '#121524';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h, 9);
    ctx.fill();
    ctx.stroke();

    // Vinyl disc body
    ctx.fillStyle = '#2A304C';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 9);
    ctx.fill();
    ctx.stroke();

    // Subtle vinyl grooves
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 6);
    ctx.lineTo(x + w - 12, y + 6);
    ctx.moveTo(x + 18, y + h - 6);
    ctx.lineTo(x + w - 18, y + h - 6);
    ctx.stroke();

    // Specular sheen bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.roundRect(x + 10, y + 3, w * 0.28, 4, 2);
    ctx.fill();

    // Center colored vinyl label + spindle hole
    const labelW = Math.min(34, w * 0.32);
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x + w / 2 - labelW / 2, y + 3, labelW, h - 6, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.type === 'normal_book') {
    const cover = p.bookColor || '#38BDF8';
    // 3D bottom edge (pages shadow)
    ctx.fillStyle = '#D6C7A9';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Hardcover top
    ctx.fillStyle = cover;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Cream page block on right side
    const pageW = Math.min(18, w * 0.2);
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.roundRect(x + w - pageW - 2, y + 2.5, pageW, h - 5, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(21, 24, 40, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + w - pageW, y + 7);
    ctx.lineTo(x + w - 4, y + 7);
    ctx.moveTo(x + w - pageW, y + 12);
    ctx.lineTo(x + w - 4, y + 12);
    ctx.stroke();

    // Book spine gold bands on left
    ctx.fillStyle = '#FFBE2E';
    ctx.fillRect(x + 9, y + 2, 3.5, h - 4);
    ctx.fillRect(x + 16, y + 2, 2, h - 4);

    // Top cover highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.beginPath();
    ctx.roundRect(x + 22, y + 3, w - pageW - 28, 3.5, 2);
    ctx.fill();

    // Silky bookmark ribbon hanging down
    ctx.fillStyle = '#FF7E6B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.65, y + h - 2);
    ctx.lineTo(x + w * 0.65 + 7, y + h - 2);
    ctx.lineTo(x + w * 0.65 + 7, y + h + 11);
    ctx.lineTo(x + w * 0.65 + 3.5, y + h + 8);
    ctx.lineTo(x + w * 0.65, y + h + 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'bouncy_pillow') {
    const col = p.pillowColor || '#F472B6';
    // 3D plump underside
    ctx.fillStyle = '#BE185D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h + 2, 13);
    ctx.fill();
    ctx.stroke();

    // Soft puffy pillow body
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(x, y - 2, w, h + 4, 13);
    ctx.fill();
    ctx.stroke();

    // Dashed quilt stitching inside rim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.roundRect(x + 5, y + 2, w - 10, h - 4, 9);
    ctx.stroke();
    ctx.setLineDash([]);

    // Two tufted cushion buttons
    [x + w * 0.24, x + w * 0.76].forEach((bx) => {
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, y + h / 2, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Clear upward bounce chevron in center
    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 6, y + h / 2 + 2);
    ctx.lineTo(x + w / 2, y + h / 2 - 4);
    ctx.lineTo(x + w / 2 + 6, y + h / 2 + 2);
    ctx.stroke();
  } else if (p.type === 'moving_plant') {
    // Wooden planter box with 3D underside
    ctx.fillStyle = '#78350F';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 7);
    ctx.fill();
    ctx.stroke();

    // Wood slat vertical seams
    ctx.strokeStyle = 'rgba(21, 24, 40, 0.35)';
    ctx.lineWidth = 1.4;
    for (let sx = x + 18; sx < x + w - 12; sx += 18) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 2);
      ctx.lineTo(sx, y + h - 2);
      ctx.stroke();
    }

    // Lush green grass strip on top edge
    ctx.fillStyle = '#34D399';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x + 2, y - 2, w - 4, 8, [6, 6, 3, 3]);
    ctx.fill();
    ctx.stroke();

    // Sprouting leaves on both ends
    const sway = Math.sin(now * 0.006 + x * 0.02) * 0.16;
    [
      { lx: x + 6, dir: -1 },
      { lx: x + w - 6, dir: 1 },
    ].forEach(({ lx, dir }) => {
      ctx.save();
      ctx.translate(lx, y);
      ctx.rotate(dir * (0.45 + sway));
      ctx.fillStyle = '#10B981';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(dir * 6, -4, 7.5, 4, dir * -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Subtle direction chevron in center
    const dirSign = p.vx >= 0 ? 1 : -1;
    ctx.strokeStyle = '#FEF3C7';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 4 * dirSign, y + 11);
    ctx.lineTo(x + w / 2 + 2 * dirSign, y + 14.5);
    ctx.lineTo(x + w / 2 - 4 * dirSign, y + 18);
    ctx.stroke();
  } else if (p.type === 'cloud_tea') {
    // Fluffy layered pastel tea cloud with crisp outline
    const cy = y + h * 0.55;
    ctx.fillStyle = '#F9A8D4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;

    // Cloud silhouette path
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 5, w - 12, h - 2, 10);
    ctx.arc(x + 16, cy, 12, 0, Math.PI * 2);
    ctx.arc(x + w * 0.38, cy - 5, 14, 0, Math.PI * 2);
    ctx.arc(x + w * 0.64, cy - 4, 13, 0, Math.PI * 2);
    ctx.arc(x + w - 16, cy, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Soft cream-pink inner fill
    ctx.fillStyle = '#FCE7F3';
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 4, w - 12, h - 3, 10);
    ctx.arc(x + 16, cy - 1, 11, 0, Math.PI * 2);
    ctx.arc(x + w * 0.38, cy - 5, 13, 0, Math.PI * 2);
    ctx.arc(x + w * 0.64, cy - 4, 12, 0, Math.PI * 2);
    ctx.arc(x + w - 16, cy - 1, 11, 0, Math.PI * 2);
    ctx.fill();

    // Underside tint shadow
    ctx.fillStyle = 'rgba(244, 114, 182, 0.32)';
    ctx.beginPath();
    ctx.roundRect(x + 10, y + h - 6, w - 20, 6, 4);
    ctx.fill();
  } else if (p.type === 'spikes_cactus') {
    // Terracotta / stone base with 3D underside
    ctx.fillStyle = '#7C2D12';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y + depth, w, h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();

    // Safe center green landing strip indicator
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.roundRect(x + w * 0.32, y + 4, w * 0.36, 4, 2);
    ctx.fill();

    // Sharp cactus clusters on danger side(s)
    const drawCactusSpikes = (sx: number) => {
      // Three sharp thorns with crimson warning tips
      for (let i = 0; i < 3; i++) {
        const tx = sx + i * 9;
        const th = i === 1 ? 15 : 11;
        ctx.fillStyle = '#16A34A';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, y + 1);
        ctx.lineTo(tx + 4.5, y - th);
        ctx.lineTo(tx + 9, y + 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Red warning tip
        ctx.fillStyle = '#F43F5E';
        ctx.beginPath();
        ctx.arc(tx + 4.5, y - th + 1, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const side = p.spikeSide || 'right';
    if (side === 'left' || side === 'both') drawCactusSpikes(x + 4);
    if (side === 'right' || side === 'both') drawCactusSpikes(x + w - 31);
  } else if (p.type === 'crumbling_wood') {
    // Shake slightly when crumbling countdown is active
    const shakeX = p.crumbleTimer !== undefined ? Math.sin(now * 0.08) * 2.5 : 0;
    const bx = x + shakeX;

    // Dark 3D wood underside
    ctx.fillStyle = '#451A03';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bx, y + depth, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Aged plank body
    ctx.fillStyle = '#92400E';
    ctx.beginPath();
    ctx.roundRect(bx, y, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Wood grain lines
    ctx.strokeStyle = 'rgba(254, 243, 199, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bx + 8, y + 6);
    ctx.lineTo(bx + w * 0.42, y + 6);
    ctx.moveTo(bx + w * 0.56, y + h - 6);
    ctx.lineTo(bx + w - 10, y + h - 6);
    ctx.stroke();

    // Corner nail heads
    ctx.fillStyle = '#CBD5E1';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    [bx + 9, bx + w - 9].forEach((nx) => {
      ctx.beginPath();
      ctx.arc(nx, y + h / 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Center crack (widens when triggered)
    ctx.strokeStyle = INK;
    ctx.lineWidth = p.crumbleTimer !== undefined ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(bx + w * 0.48, y + 1);
    ctx.lineTo(bx + w * 0.44, y + h * 0.45);
    ctx.lineTo(bx + w * 0.53, y + h * 0.65);
    ctx.lineTo(bx + w * 0.49, y + h - 1);
    ctx.stroke();
  } else if (p.type === 'rhythm_ghost') {
    const isSolid = p.opacity >= 0.45;
    if (!isSolid) {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.75)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Crystal underside
      ctx.fillStyle = '#581C87';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(x, y + depth, w, h, 10);
      ctx.fill();
      ctx.stroke();

      // Vibrant amethyst crystal top
      ctx.fillStyle = '#A855F7';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.fill();
      ctx.stroke();

      // Faceted crystal sheen
      ctx.fillStyle = 'rgba(243, 232, 255, 0.45)';
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 3);
      ctx.lineTo(x + w * 0.42, y + 3);
      ctx.lineTo(x + w * 0.34, y + h - 4);
      ctx.lineTo(x + 6, y + h - 4);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}


/**
 * Tactile Flat 2.5D Hazard Renderer (Rain Cloud, Storm Cloud, VHS Glitch Cassette)
 */
export function drawTactileHazard(
  ctx: CanvasRenderingContext2D,
  h: Hazard,
  now: number
): void {
  ctx.save();

  if (h.type === 'storm_cloud') {
    const cx = h.x + h.width / 2;
    const cy = h.y + h.height / 2;
    const bob = Math.sin(now * 0.006 + h.x) * 2.5;
    const chargePulse = 0.5 + 0.5 * Math.sin(now * 0.014 + h.x * 0.1);
    const isDischarging = Math.sin(now * 0.018 + h.x * 0.05) > 0.15;
    ctx.translate(0, bob);

    // 1. Charged storm aura behind cloud
    ctx.fillStyle = isDischarging
      ? 'rgba(253, 224, 71, 0.24)'
      : `rgba(129, 140, 248, ${(0.14 + chargePulse * 0.14).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 4, h.width * 0.62, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Layered ominous storm cloud silhouette with thick dark ink contour
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.fillStyle = isDischarging ? '#3730A3' : '#262458';
    ctx.beginPath();
    ctx.arc(h.x + 18, h.y + 25, 16, 0, Math.PI * 2);
    ctx.arc(h.x + 36, h.y + 15, 20, 0, Math.PI * 2);
    ctx.arc(h.x + h.width - 34, h.y + 16, 18, 0, Math.PI * 2);
    ctx.arc(h.x + h.width - 18, h.y + 25, 15, 0, Math.PI * 2);
    ctx.roundRect(h.x + 10, h.y + 20, h.width - 20, 20, 10);
    ctx.stroke();
    ctx.fill();

    // 3. Underside thunderhead shadow + internal electric glow
    ctx.fillStyle = '#18163B';
    ctx.beginPath();
    ctx.roundRect(h.x + 12, h.y + 28, h.width - 24, 10, 5);
    ctx.fill();

    if (isDischarging) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.beginPath();
      ctx.ellipse(cx, h.y + 26, h.width * 0.28, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Fierce glowing brows + electric eyes
    ctx.fillStyle = isDischarging ? '#FEF08A' : '#FFBE2E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    [-10, 10].forEach((dx) => {
      ctx.beginPath();
      ctx.arc(cx + dx, cy + 2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Furrowed angry storm brows
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 15, cy - 4);
    ctx.lineTo(cx - 5, cy - 1);
    ctx.moveTo(cx + 15, cy - 4);
    ctx.lineTo(cx + 5, cy - 1);
    ctx.stroke();

    // 5. Slanted driving storm rain streaks under cloud
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
    ctx.lineWidth = 1.8;
    for (let r = 0; r < 4; r++) {
      const p = (now * 0.0045 + r * 0.26) % 1;
      const rx = h.x + 14 + r * ((h.width - 28) / 3) - p * 8;
      const ry = h.y + 38 + p * 22;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 8);
      ctx.stroke();
    }

    // 6. Dynamic forked electric arc + white-hot core + sparks
    if (isDischarging) {
      const jitter = Math.sin(now * 0.08) * 3;
      const pts: Array<[number, number]> = [
        [cx, h.y + 35],
        [cx - 7 + jitter, h.y + 46],
        [cx + 4 - jitter * 0.5, h.y + 52],
        [cx - 5 + jitter, h.y + 66],
      ];

      // Dark outer ink stroke for tactile contrast
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();

      // Electric gold body
      ctx.strokeStyle = '#FFBE2E';
      ctx.lineWidth = 4;
      ctx.stroke();

      // White-hot inner core
      ctx.strokeStyle = '#FFFDF5';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Side branch fork
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[1][0] - 9, pts[1][1] + 9);
      ctx.moveTo(pts[2][0], pts[2][1]);
      ctx.lineTo(pts[2][0] + 10, pts[2][1] + 8);
      ctx.stroke();

      // Crackling tip spark
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.arc(pts[3][0], pts[3][1], 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (h.type === 'glitch') {
    // Tactile Retro VHS Cassette
    const bx = h.x;
    const by = h.y;
    const bw = h.width;
    const bh = h.height;

    // 3D underside shadow
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(bx, by + 4, bw, bh, 8);
    ctx.fill();
    ctx.stroke();

    // Cassette shell
    ctx.fillStyle = '#2A304C';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 8);
    ctx.fill();
    ctx.stroke();

    // Bright coral retro label strip
    ctx.fillStyle = '#FF7E6B';
    ctx.beginPath();
    ctx.roundRect(bx + 6, by + 5, bw - 12, 13, 4);
    ctx.fill();
    ctx.stroke();

    // Window with two spinning white tape reels
    ctx.fillStyle = '#151828';
    ctx.beginPath();
    ctx.roundRect(bx + 12, by + 21, bw - 24, 15, 5);
    ctx.fill();

    const spin = now * 0.008;
    [bx + 24, bx + bw - 24].forEach((rx) => {
      ctx.save();
      ctx.translate(rx, by + 28.5);
      ctx.rotate(spin);
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(4, 0);
      ctx.moveTo(0, -4);
      ctx.lineTo(0, 4);
      ctx.stroke();
      ctx.restore();
    });
  } else {
    // NEW Tactile Flat 2.5D Rain Cloud!
    const cx = h.x + h.width / 2;
    const bob = Math.sin(now * 0.0045 + h.x) * 2;
    ctx.translate(0, bob);

    // 1. Crisp thick dark outline + sky-blue puffy body
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(h.x + 20, h.y + 22, 15, 0, Math.PI * 2);
    ctx.arc(cx, h.y + 15, 19, 0, Math.PI * 2);
    ctx.arc(h.x + h.width - 20, h.y + 22, 15, 0, Math.PI * 2);
    ctx.roundRect(h.x + 12, h.y + 17, h.width - 24, 19, 9);
    ctx.stroke();
    ctx.fill();

    // 2. Soft underside 2.5D depth shadow
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.roundRect(h.x + 14, h.y + 26, h.width - 28, 8, 4);
    ctx.fill();

    // 3. Soft glossy white highlight arc on top puff
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx - 2, h.y + 15, 13, -Math.PI * 0.85, -Math.PI * 0.3);
    ctx.stroke();

    // 4. Cute sleepy eyes + tiny cheek blush
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 8, h.y + 21, 3, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 8, h.y + 21, 3, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 202, 212, 0.65)';
    ctx.beginPath();
    ctx.ellipse(cx - 14, h.y + 23, 3.2, 1.8, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 14, h.y + 23, 3.2, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // 5. Crisp falling vector teardrops with dark outline & shine
    for (let r = 0; r < 4; r++) {
      const progress = ((now * 0.0022 + r * 0.27) % 1);
      const dropX = h.x + 16 + r * ((h.width - 32) / 3);
      const dropY = h.y + 36 + progress * 22;
      const alpha = progress < 0.8 ? 1 : (1 - progress) * 5;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = '#BAE6FD';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(dropX, dropY - 5);
      ctx.quadraticCurveTo(dropX + 4, dropY + 1, dropX, dropY + 4.5);
      ctx.quadraticCurveTo(dropX - 4, dropY + 1, dropX, dropY - 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
}


/**
 * Dynamic slanted rain streaks + cool storm vignette (Screen Space)
 */
export function drawRainStormOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity: number,
  now: number
): void {
  if (intensity <= 0.02) return;
  ctx.save();

  // Subtle cool storm vignette at edges
  const vig = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.28,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.72
  );
  vig.addColorStop(0, 'rgba(15, 23, 42, 0)');
  vig.addColorStop(1, `rgba(14, 30, 58, ${(0.34 * intensity).toFixed(2)})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  // Slanted crisp rain streaks
  ctx.strokeStyle = `rgba(186, 230, 253, ${(0.52 * intensity).toFixed(2)})`;
  ctx.lineCap = 'round';
  for (let i = 0; i < 28; i++) {
    const speed = 0.85 + (i % 4) * 0.22;
    const len = 18 + (i % 3) * 10;
    const x = (((i * 73.1 - now * 0.22 * speed) % (width + 60)) + width + 60) % (width + 60) - 30;
    const y = ((i * 97.7 + now * 0.95 * speed) % (height + 60)) - 30;
    ctx.lineWidth = i % 3 === 0 ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.28, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Dramatic forked lightning strike flash when hit by a Storm Cloud (Screen Space)
 */
export function drawStormLightningFlash(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  flashRatio: number,
  now: number
): void {
  if (flashRatio <= 0.02) return;
  ctx.save();

  // Quick white-cyan sky flash
  ctx.fillStyle = `rgba(224, 242, 254, ${(flashRatio * 0.42).toFixed(2)})`;
  ctx.fillRect(0, 0, width, height);

  // Forked lightning bolt descending from top edge
  if (flashRatio > 0.25) {
    const startX = width * 0.5 + Math.sin(now * 0.05) * (width * 0.16);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = Math.min(1, flashRatio * 1.3);

    const segs: Array<[number, number]> = [
      [startX, 0],
      [startX - 24, height * 0.18],
      [startX + 18, height * 0.34],
      [startX - 16, height * 0.54],
      [startX + 10, height * 0.72],
    ];

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    segs.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();

    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Side forks
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(segs[1][0], segs[1][1]);
    ctx.lineTo(segs[1][0] - 42, segs[1][1] + 55);
    ctx.moveTo(segs[2][0], segs[2][1]);
    ctx.lineTo(segs[2][0] + 46, segs[2][1] + 62);
    ctx.stroke();
  }

  ctx.restore();
}
