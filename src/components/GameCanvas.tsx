import React, { useEffect, useRef, useState, useCallback } from 'react';
import { audioEngine } from '../audio/lofiAudio';
import {
  CharacterId,
  Platform,
  PlatformType,
  ItemType,
  Particle,
  ComboPopup,
  SkyPhase,
  Hazard,
  PlayMode,
  LevelRecord,
  VkUserProfile,
} from '../types';
import {
  RefreshCw,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  Trophy,
  Music,
  Menu,
  Video,
  Heart,
  Maximize2,
  ShoppingBag,
  Star,
  Award,
  CheckCircle2,
  Lock,
  Flag,
  ArrowRight,
  List,
  Home,
  Layers,
  Gift,
  Share2,
  HelpCircle,
} from 'lucide-react';
import { vkSdk } from '../utils/vkSdk';
import { useLanguage } from '../utils/useLanguage';
import { translations } from '../utils/translations';
import { getLevelDef, LEVELS } from '../utils/levelsData';
import { getNextLockedSkin } from '../utils/skinsData';
import { drawCharacterModel } from '../utils/characterRenderer';
import {
  drawParallaxAtmosphere,
  drawCollectibleItem,
  drawActiveShieldSphere,
  drawCircularBonusTimer,
  drawSpeedLinesOverlay,
  drawTactilePlatform,
  drawTactileHazard,
  drawRainStormOverlay,
  drawStormLightningFlash,
  getLocationProgress,
  ENDLESS_LOCATIONS,
} from '../utils/worldRenderer';
import { CharacterAvatar } from './CharacterAvatar';
import { DevActionPayload } from './DevAdminModal';
import {
  VinylLogoIcon,
  EndlessModeIcon,
  LevelsModeIcon,
  LofiNoteIcon,
  RescueCloudIcon,
  PauseBarsIcon,
  EnergyShieldIcon,
  EspressoBoostIcon,
  StarBadgeIcon,
} from './LofiIcons';

interface GameCanvasProps {
  selectedCharacter: CharacterId;
  unlockedCharacters: CharacterId[];
  notesCollected: number;
  onCollectNotes: (amount: number) => void;
  onUpdateScore: (score: number, height: number) => void;
  onRunCompleted: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onOpenMenu: (stats?: { height: number; notes: number; score: number }) => void;
  onOpenLeaderboard: () => void;
  onOpenShop: () => void;
  onOpenDaily: () => void;
  onOpenHelp: () => void;
  onOpenDev: () => void;
  godMode: boolean;
  devAction: DevActionPayload | null;
  tutorialCompleted: boolean;
  onCompleteTutorial: () => void;
  seenHints: string[];
  onMarkHintSeen: (hintKey: string) => void;
  unclaimedRewardsCount: number;
  vkProfile: VkUserProfile | null;
  onToggleFullscreen: () => void;
  // Level Mode Props
  playMode: PlayMode;
  onSelectMode: (mode: PlayMode) => void;
  selectedLevelId: number;
  onSelectLevelId: (levelId: number) => void;
  levelProgress: Record<number, LevelRecord>;
  onLevelComplete: (levelId: number, stars: number, score: number, notes: number) => void;
  onOpenLevelSelect: () => void;
  isMenuOpen?: boolean;
  restartTrigger?: number;
  returnToStartTrigger?: number;
}

const SKY_PHASES: SkyPhase[] = [
  {
    minHeight: 0,
    maxHeight: 650,
    name: 'Уютная Комната',
    description: 'Теплый ло-фай салон с арочной рамкой окна, гирляндами и лампой',
    bgGradient: ['#E29587', '#9E8FB2', '#2B2D42'],
    fogColor: '#E29587',
    starDensity: 0,
    rainDensity: 8,
  },
  {
    minHeight: 650,
    maxHeight: 1500,
    name: 'Lo-Fi Сумерки',
    description: 'Пыльный фиолетовый силуэт города, светящаяся луна и винил',
    bgGradient: ['#9E8FB2', '#5E6472', '#2B2D42'],
    fogColor: '#9E8FB2',
    starDensity: 30,
    rainDensity: 4,
  },
  {
    minHeight: 1500,
    maxHeight: 2500,
    name: 'Космическая Аврора',
    description: 'Глубокий индиго, переливы северного сияния и созвездия',
    bgGradient: ['#2B2D42', '#1E2030', '#151624'],
    fogColor: '#8D99AE',
    starDensity: 70,
    rainDensity: 0,
  },
  {
    minHeight: 2500,
    maxHeight: 99999,
    name: 'Звездный Космос',
    description: 'Сказочные кольчатые планеты, космические туманности и галактики',
    bgGradient: ['#151624', '#2B2D42', '#3D2838'],
    fogColor: '#FFCAD4',
    starDensity: 120,
    rainDensity: 0,
  },
];

// Helper utilities for smooth biome color blending with memoized color cache
const colorCache = new Map<string, [number, number, number]>();

function parseHexColor(hex: string): [number, number, number] {
  let cached = colorCache.get(hex);
  if (cached) return cached;
  let c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map((x) => x + x).join('');
  const num = parseInt(c, 16);
  cached = [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  colorCache.set(hex, cached);
  return cached;
}

function blendColors(c1: string, c2: string, ratio: number): string {
  const [r1, g1, b1] = parseHexColor(c1);
  const [r2, g2, b2] = parseHexColor(c2);
  const r = Math.round(r1 + (r2 - r1) * ratio);
  const g = Math.round(g1 + (g2 - g1) * ratio);
  const b = Math.round(b1 + (b2 - b1) * ratio);
  return `rgb(${r}, ${g}, ${b})`;
}

function getSmoothSkyColors(height: number): [string, string, string] {
  let idx = 0;
  for (let i = 0; i < SKY_PHASES.length; i++) {
    if (height >= SKY_PHASES[i].minHeight) idx = i;
  }
  const currentPhase = SKY_PHASES[idx];
  const nextPhase = SKY_PHASES[idx + 1];

  if (!nextPhase) return currentPhase.bgGradient;

  // Transition zone: 80 meters before next phase threshold
  const transStart = nextPhase.minHeight - 80;
  if (height > transStart) {
    const ratio = Math.min(1, Math.max(0, (height - transStart) / 80));
    const c0 = blendColors(currentPhase.bgGradient[0], nextPhase.bgGradient[0], ratio);
    const c1 = blendColors(currentPhase.bgGradient[1], nextPhase.bgGradient[1], ratio);
    const c2 = blendColors(currentPhase.bgGradient[2], nextPhase.bgGradient[2], ratio);
    return [c0, c1, c2];
  }

  return currentPhase.bgGradient;
}

// Rich Height-based Background Visual Elements
function drawBackgroundElements(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraY: number,
  heightMeters: number
) {
  ctx.save();

  if (heightMeters < 650) {
    // 0-650m: Cozy Lounge (Detailed arched window, lo-fi desk silhouette, lamp glow & fairy lights string)
    // 1. Cozy Arched Window in center background
    const winX = width * 0.18;
    const winY = cameraY + height * 0.18;
    const winW = width * 0.64;
    const winH = height * 0.45;

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, [winW / 2, winW / 2, 8, 8]);
    ctx.fill();
    ctx.stroke();

    // Window pane grid lines
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(winX + winW / 2, winY + 15);
    ctx.lineTo(winX + winW / 2, winY + winH);
    ctx.moveTo(winX, winY + winH * 0.45);
    ctx.lineTo(winX + winW, winY + winH * 0.45);
    ctx.stroke();
    ctx.restore();

    // 2. Cozy Desk & Lamp Silhouette on Bottom Right
    const deskX = width - 130;
    const deskY = cameraY + height * 0.62;
    // Warm Lamp Light Cone
    const lampGrad = ctx.createRadialGradient(deskX + 35, deskY - 30, 5, deskX + 35, deskY + 40, 110);
    lampGrad.addColorStop(0, 'rgba(253, 224, 71, 0.32)');
    lampGrad.addColorStop(0.6, 'rgba(251, 191, 36, 0.15)');
    lampGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = lampGrad;
    ctx.beginPath();
    ctx.arc(deskX + 35, deskY - 30, 110, 0, Math.PI * 2);
    ctx.fill();

    // Desk Lamp Base & Head
    ctx.fillStyle = 'rgba(45, 35, 55, 0.35)';
    ctx.beginPath();
    ctx.arc(deskX + 35, deskY - 30, 10, 0, Math.PI * 2); // lamp shade
    ctx.fillRect(deskX + 32, deskY - 20, 6, 45); // pole
    ctx.fillRect(deskX + 10, deskY + 25, 50, 8); // desk surface
    ctx.fill();

    // 3. Bookshelf Silhouette on Bottom Left
    const shelfX = 18;
    const shelfY = cameraY + height * 0.55;
    ctx.fillStyle = 'rgba(45, 35, 55, 0.30)';
    ctx.fillRect(shelfX, shelfY, 70, 6);
    ctx.fillRect(shelfX + 8, shelfY - 28, 12, 28);
    ctx.fillRect(shelfX + 23, shelfY - 34, 14, 34);
    ctx.fillRect(shelfX + 40, shelfY - 22, 10, 22);

    // 4. Hanging Fairy Light Garlands across the top
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, cameraY + 30);
    ctx.quadraticCurveTo(width / 2, cameraY + 75, width, cameraY + 30);
    ctx.stroke();

    for (let b = 0; b < 10; b++) {
      const bx = (width / 9) * b;
      const by = cameraY + 30 + Math.sin((b / 9) * Math.PI) * 45;
      const bulbColor = b % 3 === 0 ? '#fde047' : b % 3 === 1 ? '#f472b6' : '#a7f3d0';
      ctx.fillStyle = bulbColor;
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();

      // Soft glow halo
      ctx.fillStyle = bulbColor === '#fde047' ? 'rgba(253, 224, 71, 0.28)' : 'rgba(244, 114, 182, 0.28)';
      ctx.beginPath();
      ctx.arc(bx, by, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Ambient Drifting Lo-Fi Music Notes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '16px sans-serif';
    for (let n = 0; n < 6; n++) {
      const nx = (n * 75 + Date.now() / 30) % width;
      const ny = cameraY + ((n * 140 + Math.sin(Date.now() / 800 + n) * 40) % height);
      ctx.fillText(n % 2 === 0 ? '' : '', nx, ny);
    }
  } else if (heightMeters < 1500) {
    // 650-1500m: Lo-Fi Twilight (Detailed city skyline silhouette, glowing crescent moon, floating vinyl & paper airplane)
    const horizonY = cameraY + height * 0.70;

    // 1. Distant City Skyline Silhouettes
    ctx.fillStyle = 'rgba(30, 27, 75, 0.35)';
    const buildingWidths = [45, 60, 35, 70, 50, 40, 65, 50];
    let curX = 0;
    for (let i = 0; i < buildingWidths.length; i++) {
      const bW = buildingWidths[i];
      const bH = 70 + (i % 3) * 35;
      ctx.fillRect(curX, horizonY - bH, bW, bH + 80);
      curX += bW + 4;
    }

    // Lit windows in a single batched path fill for maximum canvas FPS
    ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.beginPath();
    curX = 0;
    for (let i = 0; i < buildingWidths.length; i++) {
      const bW = buildingWidths[i];
      const bH = 70 + (i % 3) * 35;
      for (let wx = curX + 6; wx < curX + bW - 8; wx += 12) {
        for (let wy = horizonY - bH + 10; wy < horizonY - 10; wy += 18) {
          if ((wx + wy) % 7 > 2) {
            ctx.rect(wx, wy, 5, 7);
          }
        }
      }
      curX += bW + 4;
    }
    ctx.fill();

    // Radio Tower Beacon Signal
    const towerX = width * 0.68;
    ctx.strokeStyle = 'rgba(30, 27, 75, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(towerX, horizonY - 170);
    ctx.lineTo(towerX - 14, horizonY - 90);
    ctx.moveTo(towerX, horizonY - 170);
    ctx.lineTo(towerX + 14, horizonY - 90);
    ctx.stroke();

    // Red blinking radio light
    if (Math.sin(Date.now() / 250) > 0) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(towerX, horizonY - 172, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Luminous Crescent Moon with Radiant Glow
    const moonX = width * 0.78;
    const moonY = cameraY + height * 0.22;

    const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 60);
    moonGlow.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
    moonGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 60, 0, Math.PI * 2);
    ctx.fill();

    // Crescent Moon Shape
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = SKY_PHASES[1].bgGradient[1];
    ctx.beginPath();
    ctx.arc(moonX + 9, moonY - 4, 22, 0, Math.PI * 2);
    ctx.fill();

    // 3. Parallax Rotating Vinyl Record
    ctx.save();
    ctx.translate(width * 0.18, cameraY + height * 0.30);
    ctx.rotate(Date.now() / 2000);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.4)';
    ctx.beginPath();
    ctx.arc(0, 0, 55, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.4)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Vinyl inner label
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Floating Paper Airplane
    ctx.save();
    const planeX = (Date.now() / 18) % (width + 140) - 70;
    const planeY = cameraY + height * 0.48 + Math.sin(Date.now() / 450) * 22;
    ctx.translate(planeX, planeY);
    ctx.rotate(-0.10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(28, -9); ctx.lineTo(10, 14); ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (heightMeters < 2500) {
    // 1500-2500m: Aurora Waves & Constellations
    const auroraGrad = ctx.createLinearGradient(0, cameraY + 80, width, cameraY + 280);
    auroraGrad.addColorStop(0, 'rgba(52, 211, 153, 0.22)');
    auroraGrad.addColorStop(0.5, 'rgba(192, 132, 252, 0.26)');
    auroraGrad.addColorStop(1, 'rgba(56, 189, 248, 0.18)');
    ctx.fillStyle = auroraGrad;
    ctx.beginPath();
    ctx.moveTo(0, cameraY + 140);
    ctx.bezierCurveTo(width * 0.3, cameraY + 70 + Math.sin(Date.now() / 1100) * 35, width * 0.7, cameraY + 230, width, cameraY + 130);
    ctx.lineTo(width, cameraY + 310);
    ctx.bezierCurveTo(width * 0.6, cameraY + 360, width * 0.2, cameraY + 230, 0, cameraY + 290);
    ctx.closePath();
    ctx.fill();

    // Constellation lines
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(40, cameraY + 90); ctx.lineTo(90, cameraY + 60); ctx.lineTo(135, cameraY + 105); ctx.lineTo(185, cameraY + 75);
    ctx.stroke();
  } else {
    // 3000m+: Deep Space Cosmic Nebulae & Ringed Planet
    const nebGrad = ctx.createRadialGradient(width * 0.22, cameraY + height * 0.38, 10, width * 0.22, cameraY + height * 0.38, 150);
    nebGrad.addColorStop(0, 'rgba(236, 72, 153, 0.30)');
    nebGrad.addColorStop(1, 'rgba(236, 72, 153, 0)');
    ctx.fillStyle = nebGrad;
    ctx.beginPath();
    ctx.arc(width * 0.22, cameraY + height * 0.38, 150, 0, Math.PI * 2);
    ctx.fill();

    // Ringed planet
    ctx.save();
    ctx.translate(width * 0.78, cameraY + height * 0.24);
    ctx.fillStyle = 'rgba(244, 114, 182, 0.40)';
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 11, -0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// --- HEIGHT PROGRESSION & POWER-UP HELPERS ---
function getPlatformTypesForHeight(heightMeters: number): PlatformType[] {
  if (heightMeters < 650) {
    return ['normal_vinyl', 'normal_book', 'bouncy_pillow'];
  } else if (heightMeters < 1500) {
    return ['normal_vinyl', 'normal_book', 'bouncy_pillow', 'moving_plant', 'cloud_tea'];
  } else if (heightMeters < 2500) {
    return ['normal_vinyl', 'normal_book', 'bouncy_pillow', 'moving_plant', 'cloud_tea', 'spikes_cactus', 'crumbling_wood'];
  } else {
    return ['normal_vinyl', 'normal_book', 'bouncy_pillow', 'moving_plant', 'cloud_tea', 'spikes_cactus', 'crumbling_wood', 'rhythm_ghost'];
  }
}

function getRandomItemForHeight(heightMeters: number): ItemType | undefined {
  let dropChance = 0.28;
  if (heightMeters >= 650 && heightMeters < 1500) dropChance = 0.23;
  else if (heightMeters >= 1500 && heightMeters < 2500) dropChance = 0.19;
  else if (heightMeters >= 2500) dropChance = 0.16;

  if (Math.random() > dropChance) return undefined;

  const rand = Math.random();
  if (heightMeters < 650) {
    if (rand < 0.56) return 'note';
    if (rand < 0.74) return 'note_silver';
    if (rand < 0.80) return 'note_gold';
    if (rand < 0.91) return 'coffee';
    return 'shield';
  } else if (heightMeters < 1500) {
    if (rand < 0.45) return 'note';
    if (rand < 0.64) return 'note_silver';
    if (rand < 0.71) return 'note_gold';
    if (rand < 0.81) return 'coffee';
    if (rand < 0.89) return 'magnet';
    if (rand < 0.95) return 'shield';
    return 'rocket';
  } else {
    if (rand < 0.36) return 'note';
    if (rand < 0.56) return 'note_silver';
    if (rand < 0.65) return 'note_gold';
    if (rand < 0.75) return 'coffee';
    if (rand < 0.83) return 'magnet';
    if (rand < 0.90) return 'shield';
    if (rand < 0.95) return 'hourglass';
    return 'rocket';
  }
}

// --- DETAILED CUTE CHARACTER DRAWING FUNCTIONS ---

export const GameCanvas: React.FC<GameCanvasProps> = ({
  selectedCharacter,
  unlockedCharacters,
  notesCollected,
  onCollectNotes,
  onUpdateScore,
  onRunCompleted,
  isAudioPlaying,
  onToggleAudio,
  onOpenMenu,
  onOpenLeaderboard,
  onOpenShop,
  onOpenDaily,
  onOpenHelp,
  onOpenDev,
  godMode,
  devAction,
  tutorialCompleted,
  onCompleteTutorial,
  seenHints,
  onMarkHintSeen,
  unclaimedRewardsCount,
  vkProfile,
  onToggleFullscreen,
  playMode,
  onSelectMode,
  selectedLevelId,
  onSelectLevelId,
  levelProgress,
  onLevelComplete,
  onOpenLevelSelect,
  isMenuOpen,
  restartTrigger,
  returnToStartTrigger,
}) => {
  const { lang, t } = useLanguage();
  const langRef = useRef(lang);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const playModeRef = useRef(playMode);
  const selectedLevelIdRef = useRef(selectedLevelId);
  const levelProgressRef = useRef(levelProgress);
  const godModeRef = useRef(godMode);
  const tutorialCompletedRef = useRef(tutorialCompleted);
  const seenHintsRef = useRef<Set<string>>(new Set(seenHints));
  const logoClickRef = useRef({ count: 0, last: 0 });

  useEffect(() => {
    godModeRef.current = godMode;
  }, [godMode]);

  useEffect(() => {
    tutorialCompletedRef.current = tutorialCompleted;
  }, [tutorialCompleted]);

  useEffect(() => {
    seenHintsRef.current = new Set(seenHints);
  }, [seenHints]);

  // Interactive 4-step tutorial & Just-in-Time contextual hints
  const [tutorialStep, setTutorialStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const tutorialStepRef = useRef<0 | 1 | 2 | 3 | 4>(0);
  const [activeHint, setActiveHint] = useState<{ title: string; text: string; accent: string } | null>(null);
  const hintTimerRef = useRef<number | null>(null);

  const showHintBanner = useCallback((title: string, text: string, accent = '#FFBE2E', durationMs = 4000) => {
    setActiveHint({ title, text, accent });
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => {
      setActiveHint(null);
    }, durationMs);
  }, []);

  const updateTutorialStep = useCallback((step: 0 | 1 | 2 | 3 | 4) => {
    tutorialStepRef.current = step;
    setTutorialStep(step);
  }, []);

  useEffect(() => {
    playModeRef.current = playMode;
    setUiState((prev) => ({
      ...prev,
      isLevelMode: playMode === 'levels',
    }));
  }, [playMode]);

  useEffect(() => {
    selectedLevelIdRef.current = selectedLevelId;
    const lvlDef = getLevelDef(selectedLevelId);
    setUiState((prev) => ({
      ...prev,
      levelId: selectedLevelId,
      targetLevelHeight: lvlDef.targetHeight,
      totalLevelNotes: lvlDef.totalNotes,
    }));
  }, [selectedLevelId]);

  useEffect(() => {
    levelProgressRef.current = levelProgress;
  }, [levelProgress]);

  // Sync menu pause state
  useEffect(() => {
    gameStateRef.current.isPaused = !!isMenuOpen;
  }, [isMenuOpen]);

  // Restart trigger from Pause Menu
  const isFirstMountRestart = useRef(true);
  useEffect(() => {
    if (isFirstMountRestart.current) {
      isFirstMountRestart.current = false;
      return;
    }
    initGame();
  }, [restartTrigger]);

  // Return to Home trigger from Pause Menu
  const isFirstMountHome = useRef(true);
  useEffect(() => {
    if (isFirstMountHome.current) {
      isFirstMountHome.current = false;
      return;
    }
    gameStateRef.current.isPlaying = false;
    setUiState((prev) => ({
      ...prev,
      hasStarted: false,
      isGameOver: false,
      isLevelCleared: false,
      isLevelFailed: false,
    }));
  }, [returnToStartTrigger]);

  // Handle DEV Admin Panel actions (teleport stages, grant bonuses, extra saves)
  useEffect(() => {
    if (!devAction) return;
    const state = gameStateRef.current;
    const { width, height } = viewportRef.current;

    if (devAction.type === 'teleport_height' || devAction.type === 'add_height') {
      if (!state.isPlaying) {
        initGame();
      }
      const st = gameStateRef.current;
      const targetMeters =
        devAction.type === 'teleport_height'
          ? Math.max(0, devAction.value ?? 0)
          : st.height + (devAction.value ?? 300);

      st.isLevelMode = false;
      st.isPlaying = true;
      st.cameraY = -targetMeters * 10;
      st.height = targetMeters;
      st.maxHeight = Math.max(st.maxHeight, targetMeters);
      st.score = Math.max(st.score, targetMeters * 10);
      st.player.x = width / 2 - st.player.width / 2;
      st.player.y = st.cameraY + height * 0.55;
      st.player.vx = 0;
      st.player.vy = -12;
      st.hazards = [];

      // Regenerate fresh platforms for the target biome/stage
      const allowed = getPlatformTypesForHeight(targetMeters);
      const newPlatforms: Platform[] = [
        {
          id: `plat-dev-safe-${Date.now()}`,
          x: width / 2 - 80,
          y: st.player.y + 65,
          width: 160,
          height: 22,
          type: 'normal_vinyl',
          vx: 0,
          touched: false,
          opacity: 1,
        },
      ];
      let curY = st.player.y - 10;
      for (let i = 0; i < 24; i++) {
        const pWidth = 96 + Math.random() * 44;
        const px = Math.random() * Math.max(40, width - pWidth - 40) + 20;
        const pType = allowed[Math.floor(Math.random() * allowed.length)];
        newPlatforms.push({
          id: `plat-dev-${Date.now()}-${i}`,
          x: px,
          y: curY,
          width: pWidth,
          height: 22,
          type: pType,
          vx: pType === 'moving_plant' ? (Math.random() > 0.5 ? 1.5 : -1.5) : 0,
          touched: false,
          opacity: 1,
          item: getRandomItemForHeight(targetMeters),
          spikeSide: pType === 'spikes_cactus' ? (Math.random() < 0.5 ? 'left' : 'right') : undefined,
          bookColor: ['#F472B6', '#38BDF8', '#FFBE2E', '#C084FC'][Math.floor(Math.random() * 4)],
          pillowColor: ['#F472B6', '#34D399', '#7DD3FC', '#FFBE2E'][Math.floor(Math.random() * 4)],
        });
        curY -= 68 + Math.random() * 26;
      }
      st.platforms = newPlatforms;
      onUpdateScore(st.score, targetMeters);
      setUiState((prev) => ({
        ...prev,
        hasStarted: true,
        isGameOver: false,
        isLevelCleared: false,
        isLevelFailed: false,
        isLevelMode: false,
        height: targetMeters,
        score: st.score,
      }));
    } else if (devAction.type === 'give_shield') {
      state.shieldActive = true;
    } else if (devAction.type === 'give_coffee') {
      state.teaBoostTimer = 180;
    } else if (devAction.type === 'give_magnet') {
      state.magnetTimer = 300;
    } else if (devAction.type === 'give_rocket') {
      state.rocketTimer = 180;
    } else if (devAction.type === 'give_slowmo') {
      state.slowMoTimer = 420;
    } else if (devAction.type === 'add_saves') {
      state.fallSavesRemaining += devAction.value ?? 5;
      setUiState((prev) => ({ ...prev, fallSavesLeft: state.fallSavesRemaining }));
    }
  }, [devAction]);

  // Subscribe to VK Bridge pause/resume events (view hide, ads)
  useEffect(() => {
    const unsubPause = vkSdk.subscribePause((isPaused) => {
      gameStateRef.current.isPaused = isPaused;
    });
    return () => {
      unsubPause();
    };
  }, []);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef({ width: 400, height: 700, dpr: 1 });

  const syncCanvasSize = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return viewportRef.current;
    const width = Math.max(320, container.clientWidth);
    const height = Math.max(480, container.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    viewportRef.current = { width, height, dpr };
    return viewportRef.current;
  }, []);

  // Game state references (for animation loop to avoid stale closures)
  const gameStateRef = useRef({
    isPlaying: false,
    isPaused: false,
    score: 0,
    height: 0,
    maxHeight: 0,
    combo: 0,
    perfectJumps: 0,
    notesThisRun: 0,
    // Level Mode Specific
    isLevelMode: false,
    levelId: 1,
    targetLevelHeight: 0,
    totalLevelNotes: 0,
    isLevelCompleted: false,
    isLevelFailed: false,
    levelFailReason: '' as 'fall' | 'spikes' | 'glitch' | '',
    // Player Physics
    player: {
      x: 200,
      y: 400,
      width: 44,
      height: 48,
      vx: 0,
      vy: 0,
      facing: 'right' as 'left' | 'right',
      squash: 1, // vertical stretch/squash for bouncy visual
      isGrounded: false,
    },
    cameraY: 0,
    platforms: [] as Platform[],
    particles: [] as Particle[],
    popups: [] as ComboPopup[],
    hazards: [] as Hazard[],
    // Inputs
    leftPressed: false,
    rightPressed: false,
    // Beat timing
    lastBeatPulse: Date.now(),
    bpm: 75,
    // Glitch & Rain effects
    glitchTime: 0,
    rainEffectTime: 0,
    stormFlashTimer: 0,
    // Fall saves count
    fallSavesRemaining: 3,
    // Biome toast state
    lastBiomeIndex: 0,
    biomeToast: null as { title: string; desc: string; life: number; maxLife: number } | null,
    // Active Power-Up Timers & States
    shieldActive: false,
    magnetTimer: 0,
    rocketTimer: 0,
    slowMoTimer: 0,
    teaBoostTimer: 0,
    // Juice / Visual Feedback
    screenShake: 0,
    cameraZoom: 1,
    shockwaves: [] as Array<{ x: number; y: number; r: number; maxR: number; alpha: number; color: string }>,
    playerTrail: [] as Array<{ x: number; y: number; alpha: number; color: string }>,
  });

  const [notePulseKey, setNotePulseKey] = useState(0);

  // UI state bindings for react overlay
  const [uiState, setUiState] = useState({
    score: 0,
    height: 0,
    combo: 0,
    notes: 0,
    phaseName: SKY_PHASES[0].name,
    isGameOver: false,
    fallSavesLeft: 3,
    hasStarted: false,
    shieldActive: false,
    coffeeSeconds: 0,
    magnetSeconds: 0,
    rocketSeconds: 0,
    slowMoSeconds: 0,
    // Level Mode UI state
    isLevelMode: false,
    levelId: 1,
    targetLevelHeight: 120,
    totalLevelNotes: 12,
    isLevelCleared: false,
    isLevelFailed: false,
    starsEarned: 0,
    levelFailReason: '',
  });

  const lastUiSyncRef = useRef<number>(0);
  const lastUiShieldRef = useRef<boolean>(false);
  const lastScoreUpdateRef = useRef<number>(0);

  // Reset & Setup Game World
  const initGame = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const { width, height } = syncCanvasSize();

    const initialPlayerX = width / 2 - 22;
    const initialPlayerY = height - 120;

    const isLevel = playModeRef.current === 'levels';
    const lvlId = selectedLevelIdRef.current;
    const lvlDef = getLevelDef(lvlId);
    const targetAltitude = isLevel ? lvlDef.targetHeight : 0;
    const targetNotes = lvlDef.totalNotes;
    const allowedTypes = lvlDef.platformTypes;

    // Generate initial platforms
    const platforms: Platform[] = [];

    // Starting base pillow platform
    platforms.push({
      id: 'plat-base',
      x: width / 2 - 70,
      y: height - 60,
      width: 140,
      height: 24,
      type: 'bouncy_pillow',
      vx: 0,
      touched: true,
      opacity: 1,
      pillowColor: '#f472b6',
    });

    let curY = height - 160;

    if (isLevel) {
      // ADAPTIVE LEVEL GENERATION: Exact height match to lvlDef.targetHeight
      const totalHeightPixels = targetAltitude * 10;
      const finishY = height - 160 - totalHeightPixels;

      // Choose optimal number of platforms for smooth and comfortable climb
      const totalPlatforms = Math.max(targetNotes + 1, Math.round(totalHeightPixels / 115));
      const stepGap = totalHeightPixels / (totalPlatforms + 1);

      // Guaranteed note slot assignments across all platforms
      const itemSlots: (ItemType | undefined)[] = new Array(totalPlatforms).fill(undefined);
      let notesPlaced = 0;
      const spacing = totalPlatforms / targetNotes;
      for (let n = 0; n < targetNotes; n++) {
        const idx = Math.min(totalPlatforms - 1, Math.floor(n * spacing + 0.3));
        if (itemSlots[idx] === undefined) {
          itemSlots[idx] = 'note';
          notesPlaced++;
        }
      }
      for (let p = 0; p < totalPlatforms && notesPlaced < targetNotes; p++) {
        if (itemSlots[p] === undefined) {
          itemSlots[p] = 'note';
          notesPlaced++;
        }
      }
      // Add occasional power-ups in non-note slots
      const powerUps: ItemType[] = ['coffee', 'magnet', 'shield', 'hourglass'];
      for (let p = 0; p < totalPlatforms; p++) {
        if (itemSlots[p] === undefined && Math.random() < 0.2) {
          itemSlots[p] = powerUps[Math.floor(Math.random() * powerUps.length)];
        }
      }

      for (let i = 0; i < totalPlatforms; i++) {
        const pWidth = Math.max(88, Math.min(136, 120 - lvlId * 1.5 + (Math.random() - 0.5) * 16));
        const px = Math.random() * (width - pWidth - 40) + 20;
        let type = allowedTypes[Math.floor(Math.random() * allowedTypes.length)];
        
        // Prevent bouncy pillow right before finish to avoid accidental flyovers
        if (i >= totalPlatforms - 2 && type === 'bouncy_pillow') {
          type = 'normal_vinyl';
        }

        platforms.push({
          id: `plat-lvl-${i + 1}`,
          x: px,
          y: (height - 160) - (i + 1) * stepGap,
          width: pWidth,
          height: 22,
          type,
          vx: type === 'moving_plant' ? (Math.random() > 0.5 ? 1.4 : -1.4) : 0,
          touched: false,
          opacity: 1,
          item: itemSlots[i],
          spikeSide: type === 'spikes_cactus' ? (Math.random() < 0.5 ? 'left' : 'right') : undefined,
          bookColor: ['#f472b6', '#38bdf8', '#fbbf24', '#c084fc'][Math.floor(Math.random() * 4)],
          pillowColor: ['#f472b6', '#a7f3d0', '#bae6fd', '#fde68a'][Math.floor(Math.random() * 4)],
        });
      }

      // Finish Golden Platform at finishY
      platforms.push({
        id: 'plat-finish',
        x: width / 2 - 95,
        y: finishY,
        width: 190,
        height: 32,
        type: 'normal_vinyl',
        vx: 0,
        touched: false,
        opacity: 1,
      });
    } else {
      // Endless mode generation (with guided onboarding staircase for new players + gentle start)
      const isTutorialRun = !tutorialCompletedRef.current;
      const platformTypes: PlatformType[] = getPlatformTypesForHeight(0);

      if (isTutorialRun) {
        // Guaranteed comfortable tutorial platforms right above base:
        // 1. Safe wide vinyl slightly right
        platforms.push({
          id: 'plat-tut-1',
          x: Math.min(width - 155, width * 0.52),
          y: curY,
          width: 135,
          height: 22,
          type: 'normal_vinyl',
          vx: 0,
          touched: false,
          opacity: 1,
        });
        curY -= 66;
        // 2. Book platform with a glowing note directly ahead
        platforms.push({
          id: 'plat-tut-2',
          x: Math.max(20, width * 0.25),
          y: curY,
          width: 135,
          height: 22,
          type: 'normal_book',
          vx: 0,
          touched: false,
          opacity: 1,
          item: 'note',
          bookColor: '#38BDF8',
        });
        curY -= 68;
        // 3. Another safe vinyl with silver +5 note
        platforms.push({
          id: 'plat-tut-3',
          x: Math.max(20, width / 2 - 65),
          y: curY,
          width: 135,
          height: 22,
          type: 'normal_vinyl',
          vx: 0,
          touched: false,
          opacity: 1,
          item: 'note_silver',
        });
        curY -= 68;
        // 4. Prominent bouncy pink pillow to teach super-jumps
        platforms.push({
          id: 'plat-tut-4',
          x: Math.max(20, width / 2 - 68),
          y: curY,
          width: 136,
          height: 22,
          type: 'bouncy_pillow',
          vx: 0,
          touched: false,
          opacity: 1,
          pillowColor: '#F472B6',
        });
        curY -= 72;
      }

      for (let i = 0; i < 30; i++) {
        // Gentle early platforms: wider and closer together for smooth first 150m
        const pWidth = 108 + Math.random() * 40;
        const px = Math.random() * (width - pWidth - 40) + 20;
        const type = i < 4 ? 'normal_vinyl' : platformTypes[Math.floor(Math.random() * platformTypes.length)];
        
        platforms.push({
          id: `plat-${i}`,
          x: px,
          y: curY,
          width: pWidth,
          height: 22,
          type: type,
          vx: type === 'moving_plant' ? (Math.random() > 0.5 ? 1.5 : -1.5) : 0,
          touched: false,
          opacity: 1,
          item: getRandomItemForHeight(0),
          bookColor: ['#f472b6', '#38bdf8', '#fbbf24', '#c084fc'][Math.floor(Math.random() * 4)],
          pillowColor: ['#f472b6', '#a7f3d0', '#bae6fd', '#fde68a'][Math.floor(Math.random() * 4)],
        });

        curY -= 58 + Math.random() * 24;
      }
    }

    gameStateRef.current = {
      isPlaying: true,
      isPaused: false,
      score: 0,
      height: 0,
      maxHeight: 0,
      combo: 0,
      perfectJumps: 0,
      notesThisRun: 0,
      isLevelMode: isLevel,
      levelId: lvlId,
      targetLevelHeight: targetAltitude,
      totalLevelNotes: isLevel ? lvlDef.totalNotes : 0,
      isLevelCompleted: false,
      isLevelFailed: false,
      levelFailReason: '',
      player: {
        x: initialPlayerX,
        y: initialPlayerY,
        width: 44,
        height: 48,
        vx: 0,
        vy: -12, // start jump
        facing: 'right',
        squash: 1,
        isGrounded: false,
      },
      cameraY: 0,
      platforms,
      particles: [],
      popups: [],
      hazards: [],
      leftPressed: false,
      rightPressed: false,
      lastBeatPulse: Date.now(),
      bpm: 75,
      glitchTime: 0,
      rainEffectTime: 0,
      stormFlashTimer: 0,
      fallSavesRemaining: isLevel ? 0 : 3, // 0 fall saves in level mode
      lastBiomeIndex: isLevel ? lvlDef.biomeIndex : 0,
      biomeToast: null,
      shieldActive: false,
      magnetTimer: 0,
      rocketTimer: 0,
      slowMoTimer: 0,
      teaBoostTimer: 0,
      screenShake: 0,
      cameraZoom: 1,
      shockwaves: [],
      playerTrail: [],
    };

    setUiState({
      score: 0,
      height: 0,
      combo: 0,
      notes: 0,
      phaseName: SKY_PHASES[isLevel ? lvlDef.biomeIndex : 0].name,
      isGameOver: false,
      fallSavesLeft: isLevel ? 0 : 3,
      hasStarted: true,
      shieldActive: false,
      magnetSeconds: 0,
      rocketSeconds: 0,
      slowMoSeconds: 0,
      isLevelMode: isLevel,
      levelId: lvlId,
      targetLevelHeight: targetAltitude,
      totalLevelNotes: isLevel ? lvlDef.totalNotes : 0,
      isLevelCleared: false,
      isLevelFailed: false,
      starsEarned: 0,
      levelFailReason: '',
    });
    // Start Interactive Tutorial on first run in Endless Mode, or show Level Tip in Level Mode
    if (isLevel) {
      updateTutorialStep(0);
      const isRu = langRef.current === 'ru';
      showHintBanner(
        isRu ? `Уровень ${lvlId}: ${lvlDef.nameRu}` : `Level ${lvlId}: ${lvlDef.nameEn}`,
        isRu ? lvlDef.tipRu : lvlDef.tipEn,
        '#34D399',
        4500
      );
    } else if (!tutorialCompletedRef.current) {
      setActiveHint(null);
      updateTutorialStep(1);
    } else {
      updateTutorialStep(0);
    }
  }, [showHintBanner, updateTutorialStep]);

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameStateRef.current.leftPressed = true;
        gameStateRef.current.player.facing = 'left';
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameStateRef.current.rightPressed = true;
        gameStateRef.current.player.facing = 'right';
      }
      if (e.key === ' ' && !gameStateRef.current.isPlaying) {
        initGame();
        if (!isAudioPlaying) onToggleAudio();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameStateRef.current.leftPressed = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameStateRef.current.rightPressed = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [initGame, isAudioPlaying, onToggleAudio]);

  // Touch Swipe & Drag Control for Smartphones
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let touchStartX = 0;
    let isTouching = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouching = true;
        touchStartX = e.touches[0].clientX;
        const rect = container.getBoundingClientRect();
        const relX = e.touches[0].clientX - rect.left;

        if (relX < rect.width / 2) {
          gameStateRef.current.leftPressed = true;
          gameStateRef.current.rightPressed = false;
          gameStateRef.current.player.facing = 'left';
        } else {
          gameStateRef.current.rightPressed = true;
          gameStateRef.current.leftPressed = false;
          gameStateRef.current.player.facing = 'right';
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouching || e.touches.length === 0) return;
      const currentX = e.touches[0].clientX;
      const dx = currentX - touchStartX;
      touchStartX = currentX;

      if (Math.abs(dx) > 0.4) {
        const nextVx = gameStateRef.current.player.vx + dx * 0.34;
        gameStateRef.current.player.vx = Math.max(-10.5, Math.min(10.5, nextVx));
        if (dx < 0) {
          gameStateRef.current.leftPressed = true;
          gameStateRef.current.rightPressed = false;
          gameStateRef.current.player.facing = 'left';
        } else if (dx > 0) {
          gameStateRef.current.rightPressed = true;
          gameStateRef.current.leftPressed = false;
          gameStateRef.current.player.facing = 'right';
        }
      }
    };

    const handleTouchEnd = () => {
      isTouching = false;
      gameStateRef.current.leftPressed = false;
      gameStateRef.current.rightPressed = false;
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd);
    container.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

  // Handle Resize (HiDPI / Retina crisp canvas)
  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [syncCanvasSize]);

  // Main FPS-Independent Game Loop with Fixed Timestep Accumulator
  // Guarantees identical physics & gameplay speed across 30Hz, 60Hz, 144Hz, 240Hz monitors & slow/fast PCs
  useEffect(() => {
    let animId: number;
    let lastTime = 0;
    let accumulator = 0;
    const FIXED_STEP = 1000 / 60; // 16.6667ms per tick (exact 60 FPS physics tick)

    const updatePhysics = (width: number, height: number) => {
      const state = gameStateRef.current;
      const player = state.player;

        // Horizontal movement (scaled dynamically for widescreen desktop displays)
        const widthScale = Math.max(1, width / 440);
        const accel = (state.rainEffectTime > 0 ? 1.45 : 1.2) * (1 + (widthScale - 1) * 0.55);
        const friction = state.rainEffectTime > 0 ? 0.94 : 0.86;
        if (state.leftPressed) player.vx -= accel;
        if (state.rightPressed) player.vx += accel;
        player.vx *= friction;
        player.x += player.vx;

        // --- INTERACTIVE 4-STEP TUTORIAL PROGRESSION ---
        if (tutorialStepRef.current === 1 && (state.leftPressed || state.rightPressed || Math.abs(player.vx) > 2.2)) {
          updateTutorialStep(2);
        } else if (tutorialStepRef.current === 2 && (state.notesThisRun > 0 || state.height >= 24)) {
          updateTutorialStep(3);
        } else if (tutorialStepRef.current === 3 && state.height >= 60) {
          updateTutorialStep(4);
          onCompleteTutorial();
          setTimeout(() => {
            if (tutorialStepRef.current === 4) updateTutorialStep(0);
          }, 4200);
        }

        // --- JUST-IN-TIME CONTEXTUAL HINTS ON FIRST ENCOUNTER ---
        if (tutorialStepRef.current === 0 && !state.isLevelMode) {
          const isRu = langRef.current === 'ru';
          const hintDefs: Record<string, { titleRu: string; titleEn: string; textRu: string; textEn: string; accent: string }> = {
            moving_plant: {
              titleRu: 'Движущееся кашпо',
              titleEn: 'Moving Planter',
              textRu: 'Платформа ездит влево-вправо — лови момент!',
              textEn: 'Platform slides side to side — time your jump!',
              accent: '#34D399',
            },
            cloud_tea: {
              titleRu: 'Чайное облако',
              titleEn: 'Tea Cloud',
              textRu: 'Тает после 1 прыжка и скоро восстанавливается.',
              textEn: 'Vanishes after 1 bounce, then regenerates.',
              accent: '#F472B6',
            },
            crumbling_wood: {
              titleRu: 'Хрупкая доска',
              titleEn: 'Crumbling Plank',
              textRu: 'Ломается сразу после касания — не задерживайся!',
              textEn: 'Breaks right after landing — keep moving!',
              accent: '#FB923C',
            },
            spikes_cactus: {
              titleRu: 'Кактус-шипы',
              titleEn: 'Cactus Spikes',
              textRu: 'Приземляйся в светлый центр — избегай шипов!',
              textEn: 'Land in the bright center — avoid the spikes!',
              accent: '#FF7E6B',
            },
            rhythm_ghost: {
              titleRu: 'Ритм-кристалл',
              titleEn: 'Rhythm Crystal',
              textRu: 'Пульсирует в такт — прыгай, когда он яркий!',
              textEn: 'Pulses with the beat — jump while solid!',
              accent: '#C084FC',
            },
            storm_cloud: {
              titleRu: 'Грозовая туча',
              titleEn: 'Storm Cloud',
              textRu: 'Огибай грозу или защитись Энерго-щитом!',
              textEn: 'Dodge the storm or block it with Energy Shield!',
              accent: '#FFBE2E',
            },
            rain: {
              titleRu: 'Дождевое облако',
              titleEn: 'Rain Cloud',
              textRu: 'Дождь делает скольжение быстрее — лови инерцию!',
              textEn: 'Rain boosts horizontal slide — control momentum!',
              accent: '#38BDF8',
            },
          };

          for (const pl of state.platforms) {
            if (pl.y > state.cameraY + 60 && pl.y < state.cameraY + height - 80) {
              const def = hintDefs[pl.type];
              if (def && !seenHintsRef.current.has(pl.type)) {
                seenHintsRef.current.add(pl.type);
                onMarkHintSeen(pl.type);
                showHintBanner(
                  isRu ? def.titleRu : def.titleEn,
                  isRu ? def.textRu : def.textEn,
                  def.accent,
                  3800
                );
                break;
              }
            }
          }
          for (const hz of state.hazards) {
            if (hz.y > state.cameraY + 40 && hz.y < state.cameraY + height - 60) {
              const def = hintDefs[hz.type];
              if (def && !seenHintsRef.current.has(hz.type)) {
                seenHintsRef.current.add(hz.type);
                onMarkHintSeen(hz.type);
                showHintBanner(
                  isRu ? def.titleRu : def.titleEn,
                  isRu ? def.textRu : def.textEn,
                  def.accent,
                  3800
                );
                break;
              }
            }
          }
        }

        // Rain slick trail particles
        if (state.rainEffectTime > 0 && Math.random() < 0.4) {
          state.particles.push({
            x: player.x + Math.random() * player.width,
            y: player.y + player.height,
            vx: (Math.random() - 0.5) * 2.5,
            vy: 1 + Math.random() * 2,
            size: 3 + Math.random() * 3,
            alpha: 0.85,
            color: '#38bdf8',
            life: 20,
            maxLife: 20,
            type: 'dust',
          });
        }

        // --- ITEM COLLECTION HELPER ---
        const spawnSparkBurst = (cx: number, cy: number, count: number, colors: string[]) => {
          for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
            const spd = 2.2 + Math.random() * 4.5;
            state.particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 1.2,
              size: 4 + Math.random() * 4,
              alpha: 1,
              color: colors[i % colors.length],
              life: 24 + Math.floor(Math.random() * 14),
              maxLife: 38,
              type: 'sparkle',
            });
          }
        };

        const collectItem = (itemType: ItemType, itemX: number, itemY: number) => {
          const isRu = langRef.current === 'ru';
          if (itemType === 'note') {
            state.notesThisRun += 1;
            onCollectNotes(1);
            setNotePulseKey((k) => k + 1);
            audioEngine.playNoteCollect();
            spawnSparkBurst(itemX, itemY, 10, ['#FFBE2E', '#FFF3B0', '#FF7E6B']);
            state.popups.push({
              id: `item-${Date.now()}-${Math.random()}`,
              x: itemX,
              y: itemY - 6,
              text: '+1',
              color: '#FFBE2E',
              life: 36,
              maxLife: 36,
            });
          } else if (itemType === 'note_silver' || itemType === 'badge') {
            state.notesThisRun += 5;
            onCollectNotes(5);
            setNotePulseKey((k) => k + 1);
            audioEngine.playNoteCollect();
            spawnSparkBurst(itemX, itemY, 14, ['#7DD3FC', '#E0F2FE', '#38BDF8']);
            state.popups.push({
              id: `item-${Date.now()}-${Math.random()}`,
              x: itemX,
              y: itemY - 8,
              text: '+5',
              color: '#7DD3FC',
              life: 44,
              maxLife: 44,
            });
          } else if (itemType === 'note_gold') {
            state.notesThisRun += 15;
            onCollectNotes(15);
            setNotePulseKey((k) => k + 1);
            audioEngine.playPerfectChime();
            state.screenShake = Math.max(state.screenShake, 4);
            spawnSparkBurst(itemX, itemY, 20, ['#FDE047', '#FFBE2E', '#FFFFFF', '#FF7E6B']);
            state.popups.push({
              id: `item-${Date.now()}-${Math.random()}`,
              x: itemX,
              y: itemY - 10,
              text: '+15',
              subtext: isRu ? 'РЕДКАЯ!' : 'RARE!',
              color: '#FDE047',
              life: 52,
              maxLife: 52,
            });
          } else if (itemType === 'coffee') {
            state.teaBoostTimer = 170; // ~2.8s turbo espresso boost with speed lines + zoom out
            state.screenShake = Math.max(state.screenShake, 5);
            audioEngine.playPowerUpSound();
            spawnSparkBurst(itemX, itemY, 14, ['#F97316', '#FDE047', '#FED7AA']);
            state.popups.push({
              id: `item-${Date.now()}`,
              x: itemX,
              y: itemY,
              text: isRu ? 'ЭСПРЕССО БУСТ!' : 'ESPRESSO BOOST!',
              color: '#FB923C',
              life: 50,
              maxLife: 50,
            });
          } else if (itemType === 'magnet') {
            state.magnetTimer = 300; // 5 seconds magnet
            audioEngine.playPowerUpSound();
            spawnSparkBurst(itemX, itemY, 12, ['#C084FC', '#E9D5FF', '#F472B6']);
            state.popups.push({
              id: `item-${Date.now()}`,
              x: itemX,
              y: itemY,
              text: isRu ? 'МАГНИТ НОТ!' : 'NOTE MAGNET!',
              color: '#C084FC',
              life: 50,
              maxLife: 50,
            });
          } else if (itemType === 'shield') {
            state.shieldActive = true;
            audioEngine.playPowerUpSound();
            spawnSparkBurst(itemX, itemY, 14, ['#38BDF8', '#BAE6FD', '#FFFFFF']);
            state.popups.push({
              id: `item-${Date.now()}`,
              x: itemX,
              y: itemY,
              text: isRu ? 'ЭНЕРГО-ЩИТ!' : 'ENERGY SHIELD!',
              color: '#38BDF8',
              life: 50,
              maxLife: 50,
            });
          } else if (itemType === 'rocket') {
            state.rocketTimer = 180; // 3 seconds rocket launch
            state.screenShake = Math.max(state.screenShake, 6);
            audioEngine.playRocketSound();
            spawnSparkBurst(itemX, itemY, 16, ['#FF7E6B', '#FDE047', '#FFFFFF']);
            state.popups.push({
              id: `item-${Date.now()}`,
              x: itemX,
              y: itemY,
              text: isRu ? 'РАКЕТА!' : 'ROCKET BOOST!',
              color: '#FF7E6B',
              life: 55,
              maxLife: 55,
            });
          } else if (itemType === 'hourglass') {
            state.slowMoTimer = 420; // 7 seconds slow motion
            audioEngine.playPowerUpSound();
            spawnSparkBurst(itemX, itemY, 12, ['#34D399', '#A7F3D0', '#FDE047']);
            state.popups.push({
              id: `item-${Date.now()}`,
              x: itemX,
              y: itemY,
              text: isRu ? 'ЗАМЕДЛЕНИЕ!' : 'SLOW-MO!',
              color: '#34D399',
              life: 55,
              maxLife: 55,
            });
          }
        };

        // Screen wrapping edge teleport (pass through walls)
        if (player.x < -player.width / 2) {
          player.x = width - player.width / 2;
        } else if (player.x > width - player.width / 2) {
          player.x = -player.width / 2;
        }

        // --- POWER-UP ACTIVE TIMERS & PHYSICS OVERRIDES ---
        // 1. Slow-Mo Hourglass
        const gravity = state.slowMoTimer > 0 ? 0.22 : 0.42;
        if (state.slowMoTimer > 0) state.slowMoTimer -= 1;

        // 2. Coffee / Tea Cup Boost
        if (state.teaBoostTimer > 0) {
          state.teaBoostTimer -= 1;
          player.vy = -16.5; // continuous smooth boost upward
          // Steam particles
          if (Math.random() < 0.6) {
            state.particles.push({
              x: player.x + 22 + (Math.random() - 0.5) * 16,
              y: player.y + 40,
              vx: (Math.random() - 0.5) * 1.5,
              vy: 1 + Math.random() * 2,
              size: 5 + Math.random() * 4,
              alpha: 0.8,
              color: '#fed7aa',
              life: 25,
              maxLife: 25,
              type: 'steam',
            });
          }
        }

        // 3. Rocket Vinyl Portal
        if (state.rocketTimer > 0) {
          state.rocketTimer -= 1;
          player.vy = -24; // rapid rocket flight upward
          // Rocket trail particles
          for (let k = 0; k < 2; k++) {
            state.particles.push({
              x: player.x + 22 + (Math.random() - 0.5) * 18,
              y: player.y + 44,
              vx: (Math.random() - 0.5) * 3,
              vy: 3 + Math.random() * 4,
              size: 6 + Math.random() * 5,
              alpha: 0.9,
              color: ['#f43f5e', '#fbbf24', '#c084fc', '#38bdf8'][Math.floor(Math.random() * 4)],
              life: 20,
              maxLife: 20,
              type: 'rocket_flame',
            });
          }
        }

        // 4. Natural Proximity & Magnet Attractor logic for collectibles (Notes & Power-ups)
        const isMagnetActive = state.magnetTimer > 0;
        if (isMagnetActive) state.magnetTimer -= 1;

        state.platforms.forEach((p) => {
          if (p.item && !p.itemCollected && p.opacity > 0) {
            const itemX = p.x + p.width / 2;
            const itemY = p.y - 20;
            const pCenterX = player.x + player.width / 2;
            const pCenterY = player.y + player.height / 2;
            const dx = pCenterX - itemX;
            const dy = pCenterY - itemY;
            const dist = Math.hypot(dx, dy);

            // Natural forgiving pickup radius (48px) so jumping past notes collects them!
            // Super Magnet radius (260px)
            const effectiveRadius = isMagnetActive ? 260 : 48;

            if (dist <= effectiveRadius) {
              if (dist <= 48 || !isMagnetActive) {
                p.itemCollected = true;
                collectItem(p.item, itemX, itemY);
              } else {
                // Magnet suction beam particles
                if (Math.random() < 0.4) {
                  state.particles.push({
                    x: itemX,
                    y: itemY,
                    vx: (dx / dist) * 7,
                    vy: (dy / dist) * 7,
                    size: 3.5,
                    alpha: 0.9,
                    color: '#c084fc',
                    life: 14,
                    maxLife: 14,
                    type: 'sparkle',
                  });
                }
                // Quick suction when nearby in magnet field
                if (dist < 75) {
                  p.itemCollected = true;
                  collectItem(p.item, itemX, itemY);
                }
              }
            }
          }
        });

        // Apply Vertical gravity
        player.vy += gravity;
        player.y += player.vy;

        // Animate squash / stretch back to 1
        player.squash += (1 - player.squash) * 0.15;

        // Camera follow smoothly
        const targetCamY = player.y - height * 0.45;
        if (targetCamY < state.cameraY) {
          const step = (targetCamY - state.cameraY) * 0.09;
          state.cameraY += step;

          // Height increase - accurately bounded for level mode
          let currentH = Math.floor(-state.cameraY / 10);
          if (state.isLevelMode) {
            const lvl = getLevelDef(state.levelId);
            currentH = Math.min(lvl.targetHeight, currentH);
          }
          if (currentH > state.maxHeight) {
            const diffH = currentH - state.maxHeight;
            state.height = currentH;
            state.maxHeight = currentH;
            state.score += diffH * 10;
            
            // Throttle parent score update to prevent React render thrashing during rapid jumps
            const now = performance.now();
            if (now - lastScoreUpdateRef.current > 300) {
              lastScoreUpdateRef.current = now;
              onUpdateScore(state.score, state.height);
            }
          }
        }

        // --- PLATFORM & HAZARD GENERATION (ENDLESS MODE ONLY) ---
        if (!state.isLevelMode) {
          let currentTopPlatformY = state.platforms.reduce((min, p) => Math.min(min, p.y), height);
          let spawnedBatchCount = 0;

          while (currentTopPlatformY > state.cameraY - height * 0.6 && spawnedBatchCount < 6) {
            spawnedBatchCount++;
            let gap = Math.min(160, 65 + (state.height / 2000) * 75 + Math.random() * 25);
            let pWidth = Math.max(60, Math.min(135, (110 + Math.random() * 30) - (state.height / 2000) * 45));

            if (state.height < 650) {
              gap = 65 + Math.random() * 25;
              pWidth = 95 + Math.random() * 40;
            }

            currentTopPlatformY -= gap;
            const px = Math.random() * (width - pWidth - 40) + 20;

            const platformTypes = getPlatformTypesForHeight(state.height);
            const type = platformTypes[Math.floor(Math.random() * platformTypes.length)];
            const item = getRandomItemForHeight(state.height);

            state.platforms.push({
              id: `plat-dynamic-${Date.now()}-${spawnedBatchCount}-${Math.random()}`,
              x: px,
              y: currentTopPlatformY,
              width: pWidth,
              height: 22,
              type,
              vx: type === 'moving_plant' ? (Math.random() > 0.5 ? 1.8 : -1.8) : 0,
              touched: false,
              opacity: 1,
              item,
              spikeSide: type === 'spikes_cactus' ? (Math.random() < 0.5 ? 'left' : 'right') : undefined,
              bookColor: ['#f472b6', '#38bdf8', '#fbbf24', '#c084fc'][Math.floor(Math.random() * 4)],
              pillowColor: ['#f472b6', '#a7f3d0', '#bae6fd', '#fde68a'][Math.floor(Math.random() * 4)],
            });

            // Spawn Hazards based on height tiers (2500m+: Storm Cloud , 1500m+: VHS Glitch  / Rain , 650m+: Rain )
            if (state.height >= 2500 && Math.random() < 0.25 && state.hazards.length < 2) {
              state.hazards.push({
                id: `haz-${Date.now()}-${spawnedBatchCount}`,
                x: Math.random() * (width - 110),
                y: currentTopPlatformY - 60,
                type: 'storm_cloud',
                width: 95,
                height: 48,
                speed: (Math.random() - 0.5) * 2.0,
              });
            } else if (state.height >= 1500 && Math.random() < 0.18 && state.hazards.length < 2) {
              state.hazards.push({
                id: `haz-${Date.now()}-${spawnedBatchCount}`,
                x: Math.random() * (width - 100),
                y: currentTopPlatformY - 50,
                type: Math.random() > 0.5 ? 'glitch' : 'rain',
                width: 85,
                height: 42,
                speed: (Math.random() - 0.5) * 1.6,
              });
            } else if (state.height >= 650 && Math.random() < 0.14 && state.hazards.length < 2) {
              state.hazards.push({
                id: `haz-${Date.now()}-${spawnedBatchCount}`,
                x: Math.random() * (width - 100),
                y: currentTopPlatformY - 50,
                type: 'rain',
                width: 85,
                height: 42,
                speed: (Math.random() - 0.5) * 1.6,
              });
            }
          }
        }

        // --- PLATFORM UPDATES (MOVEMENT, CRUMBLING & REGENERATION & RHYTHM GHOST) ---
        state.platforms.forEach((p) => {
          // 1. Moving platforms (slowed during slow-mo)
          if (p.vx !== 0) {
            const moveSpeed = p.vx * (state.slowMoTimer > 0 ? 0.5 : 1.0);
            p.x += moveSpeed;
            if (p.x <= 15 || p.x + p.width >= width - 15) {
              p.vx = -p.vx;
            }
          }

          // 2. Crumbling Wood platform timer countdown & trigger regeneration
          if (p.type === 'crumbling_wood' && p.crumbleTimer !== undefined && p.crumbleTimer > 0) {
            p.crumbleTimer -= 1;
            if (p.crumbleTimer === 0) {
              p.opacity = 0;
              p.respawnTimer = 180; // 3.0s regeneration timer
              p.maxRespawnTimer = 180;
              audioEngine.playCrumbleSound();
              // Wood splinter particles
              for (let i = 0; i < 10; i++) {
                state.particles.push({
                  x: p.x + Math.random() * p.width,
                  y: p.y + Math.random() * p.height,
                  vx: (Math.random() - 0.5) * 5,
                  vy: Math.random() * 3,
                  size: 4 + Math.random() * 4,
                  alpha: 0.9,
                  color: '#92400e',
                  life: 30,
                  maxLife: 30,
                  type: 'dust',
                });
              }
            }
          }

          // 3. Platform Regeneration countdown (cloud_tea & crumbling_wood)
          if (p.respawnTimer !== undefined && p.respawnTimer > 0) {
            p.respawnTimer -= 1;
            if (p.respawnTimer === 0) {
              p.opacity = 1;
              p.crumbleTimer = undefined;
              p.itemCollected = false;
              audioEngine.playNoteCollect();
              // Sparkle restoration effect
              for (let i = 0; i < 12; i++) {
                state.particles.push({
                  x: p.x + Math.random() * p.width,
                  y: p.y + Math.random() * p.height,
                  vx: (Math.random() - 0.5) * 4,
                  vy: (Math.random() - 0.5) * 4,
                  size: 5 + Math.random() * 4,
                  alpha: 0.9,
                  color: '#38bdf8',
                  life: 20,
                  maxLife: 20,
                  type: 'sparkle',
                });
              }
            }
          }

          // 4. Rhythm Ghost platform opacity pulsing
          if (p.type === 'rhythm_ghost') {
            const beatPulse = (Math.sin(Date.now() / 320) + 1) / 2;
            p.opacity = Math.max(0.2, beatPulse);
          }
        });

        // --- HAZARD COLLISION & SHIELD ABSORPTION ---
        state.hazards.forEach((h) => {
          h.x += h.speed * (state.slowMoTimer > 0 ? 0.5 : 1.0);
          if (h.x <= 10 || h.x + h.width >= width - 10) h.speed = -h.speed;

          // Check collision with player
          const pBox = player;
          if (
            pBox.x + pBox.width > h.x &&
            pBox.x < h.x + h.width &&
            pBox.y + pBox.height > h.y &&
            pBox.y < h.y + h.height
          ) {
            const isRu = langRef.current === 'ru';
            if (h.type === 'storm_cloud') {
              if (state.shieldActive) {
                state.shieldActive = false;
                state.screenShake = Math.max(state.screenShake, 9);
                audioEngine.playShieldBreakSound();
                for (let s = 0; s < 14; s++) {
                  const ang = (Math.PI * 2 * s) / 14;
                  state.particles.push({
                    x: player.x + player.width / 2,
                    y: player.y + player.height / 2,
                    vx: Math.cos(ang) * (3.5 + Math.random() * 3),
                    vy: Math.sin(ang) * (3.5 + Math.random() * 3),
                    size: 5 + Math.random() * 4,
                    alpha: 1,
                    color: s % 2 === 0 ? '#7DD3FC' : '#E0F2FE',
                    life: 28,
                    maxLife: 28,
                    type: 'shard',
                  });
                }
                state.popups.push({
                  id: `shld-strm-${Date.now()}`,
                  x: player.x,
                  y: player.y - 30,
                  text: isRu ? 'ЩИТ СПАС!' : 'SHIELD SAVED!',
                  color: '#38bdf8',
                  life: 50,
                  maxLife: 50,
                });
              } else {
                state.glitchTime = 35;
                state.stormFlashTimer = 22;
                state.rainEffectTime = Math.max(state.rainEffectTime, 120);
                state.screenShake = Math.max(state.screenShake, 12);
                for (let e = 0; e < 18; e++) {
                  const ang = Math.random() * Math.PI * 2;
                  const spd = 3 + Math.random() * 6;
                  state.particles.push({
                    x: player.x + player.width / 2,
                    y: player.y + player.height / 2,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd,
                    size: 4 + Math.random() * 4,
                    alpha: 1,
                    color: e % 2 === 0 ? '#FDE047' : '#7DD3FC',
                    life: 26,
                    maxLife: 26,
                    type: 'sparkle',
                  });
                }
                player.vy = 8;
                audioEngine.playGlitchSound();
                state.popups.push({
                  id: `strm-${Date.now()}`,
                  x: player.x,
                  y: player.y - 30,
                  text: isRu ? 'Грозовой Шторм! ' : 'Thunderstorm! ',
                  color: '#6366f1',
                  life: 45,
                  maxLife: 45,
                });
              }
            } else if (h.type === 'glitch' && state.glitchTime <= 0) {
              if (state.shieldActive) {
                state.shieldActive = false;
                audioEngine.playShieldBreakSound();
                state.popups.push({
                  id: `shld-gltch-${Date.now()}`,
                  x: player.x,
                  y: player.y - 30,
                  text: isRu ? 'Щит Спас от Помех! ' : 'Shield Saved from Glitch! ',
                  color: '#38bdf8',
                  life: 50,
                  maxLife: 50,
                });
              } else {
                state.glitchTime = 60;
                audioEngine.playGlitchSound();
                state.popups.push({
                  id: `pop-${Date.now()}`,
                  x: player.x,
                  y: player.y - 20,
                  text: isRu ? 'VHS Помехи! ' : 'VHS Glitch! ',
                  color: '#ec4899',
                  life: 45,
                  maxLife: 45,
                });
              }
            } else if (h.type === 'rain' && state.rainEffectTime <= 0) {
              state.rainEffectTime = 120; // 2 seconds of rainy slick boost
              audioEngine.playNoteCollect();
              state.popups.push({
                id: `pop-${Date.now()}`,
                x: player.x,
                y: player.y - 20,
                text: isRu ? 'Уютный Дождик!  Скользкий Разгон!' : 'Cozy Rain!  Wet Slick Boost!',
                color: '#38bdf8',
                life: 50,
                maxLife: 50,
              });
              for (let i = 0; i < 8; i++) {
                state.particles.push({
                  x: player.x + player.width / 2,
                  y: player.y + player.height / 2,
                  vx: (Math.random() - 0.5) * 5,
                  vy: (Math.random() - 0.5) * 5,
                  size: 4 + Math.random() * 3,
                  alpha: 0.9,
                  color: '#38bdf8',
                  life: 20,
                  maxLife: 20,
                  type: 'dust',
                });
              }
            }
          }
        });

        // --- PLATFORM COLLISION (only when falling down: player.vy > 0) ---
        if (player.vy > 0) {
          state.platforms.forEach((p) => {
            // Rhythm ghost platforms are non-solid when transparent (< 0.4 opacity)
            if (p.type === 'rhythm_ghost' && p.opacity < 0.4) return;
            if (p.opacity <= 0) return;

            const pTop = p.y;
            const pPrevBottom = player.y + player.height - player.vy;
            const pCurBottom = player.y + player.height;

            if (
              player.x + player.width > p.x + 8 &&
              player.x < p.x + p.width - 8 &&
              pPrevBottom <= pTop + 6 &&
              pCurBottom >= pTop - 4
            ) {
              // --- SPIKES & CACTUS EDGE CHECK ---
              if (p.type === 'spikes_cactus') {
                const playerCenterX = player.x + player.width / 2;
                const hitSpikeLeft = p.spikeSide === 'left' && playerCenterX < p.x + 36;
                const hitSpikeRight = p.spikeSide === 'right' && playerCenterX > p.x + p.width - 36;

                if (hitSpikeLeft || hitSpikeRight) {
                  if (state.shieldActive) {
                    state.shieldActive = false;
                    const isRu = langRef.current === 'ru';
                    audioEngine.playShieldBreakSound();
                    player.vy = -12;
                    state.popups.push({
                      id: `shld-spk-${Date.now()}`,
                      x: player.x,
                      y: player.y - 30,
                      text: isRu ? 'Щит Спас от Шипов! ' : 'Shield Saved from Spikes! ',
                      color: '#38bdf8',
                      life: 50,
                      maxLife: 50,
                    });
                  } else if (state.isLevelMode) {
                    // Level Mode: Spikes fail the level without rescue cloud
                    state.isPlaying = false;
                    state.isLevelFailed = true;
                    onRunCompleted();
                    audioEngine.playLevelFailedSound();
                    setUiState((prev) => ({
                      ...prev,
                      isLevelFailed: true,
                      isGameOver: false,
                      isLevelCleared: false,
                      levelFailReason: 'spikes',
                      score: state.score,
                      height: state.height,
                      notes: state.notesThisRun,
                    }));
                    return;
                  } else if (state.fallSavesRemaining > 0) {
                    // Consumes 1 Fall Save Cloud!
                    const isRu = langRef.current === 'ru';
                    state.fallSavesRemaining -= 1;
                    player.vy = -13;
                    audioEngine.playShieldBreakSound();
                    state.popups.push({
                      id: `save-spk-${Date.now()}`,
                      x: player.x - 20,
                      y: player.y - 30,
                      text: isRu
                        ? `Спасительное Облачко Защитило!  (Осталось: ${state.fallSavesRemaining})`
                        : `Rescue Cloud Saved You!  (Left: ${state.fallSavesRemaining})`,
                      color: '#38bdf8',
                      life: 60,
                      maxLife: 60,
                    });
                    // Cloud puff explosion particles
                    for (let i = 0; i < 12; i++) {
                      state.particles.push({
                        x: player.x + player.width / 2,
                        y: player.y + player.height / 2,
                        vx: (Math.random() - 0.5) * 6,
                        vy: (Math.random() - 0.5) * 6,
                        size: 6 + Math.random() * 6,
                        alpha: 0.9,
                        color: '#bae6fd',
                        life: 25,
                        maxLife: 25,
                        type: 'dust',
                      });
                    }
                  } else {
                    // Game Over on Spikes if no saves left!
                    const isRu = langRef.current === 'ru';
                    state.isPlaying = false;
                    onRunCompleted();
                    audioEngine.playGlitchSound();
                    setUiState((prev) => ({
                      ...prev,
                      isGameOver: true,
                      score: state.score,
                      height: state.height,
                      fallSavesLeft: 0,
                    }));
                    state.popups.push({
                      id: `spk-die-${Date.now()}`,
                      x: player.x,
                      y: player.y - 30,
                      text: isRu ? 'Шипы! Конец Игры ' : 'Spikes! Game Over ',
                      color: '#f43f5e',
                      life: 60,
                      maxLife: 60,
                    });
                  }
                  return;
                }
              }

              // LANDED ON SAFE SURFACE OF PLATFORM!
              player.y = pTop - player.height;

              // LEVEL FINISH PLATFORM LANDING CHECK
              if (p.id === 'plat-finish' && state.isLevelMode && !state.isLevelCompleted) {
                state.isLevelCompleted = true;
                state.isPlaying = false;
                player.vy = -6; // gentle victory celebration hop
                player.squash = 0.6;
                p.touched = true;
                onRunCompleted();
                audioEngine.playLevelCompleteSound();

                const lvl = getLevelDef(state.levelId);
                state.height = lvl.targetHeight;
                let stars = 1;
                if (state.notesThisRun >= lvl.starThresholds[2]) {
                  stars = 3;
                } else if (state.notesThisRun >= lvl.starThresholds[1]) {
                  stars = 2;
                } else if (state.notesThisRun >= lvl.starThresholds[0]) {
                  stars = 1;
                }

                // Joyful victory confetti explosion directly from the golden finish vinyl
                for (let i = 0; i < 45; i++) {
                  state.particles.push({
                    x: p.x + p.width / 2 + (Math.random() - 0.5) * (p.width * 0.9),
                    y: p.y - 5,
                    vx: (Math.random() - 0.5) * 12,
                    vy: -(4 + Math.random() * 9),
                    size: 6 + Math.random() * 8,
                    alpha: 1,
                    color: ['#FDE047', '#F59E0B', '#FFCAD4', '#38BDF8', '#34D399', '#C084FC'][
                      Math.floor(Math.random() * 6)
                    ],
                    life: 60,
                    maxLife: 60,
                    type: 'sparkle',
                  });
                }

                onLevelComplete(state.levelId, stars, state.score, state.notesThisRun);
                onCollectNotes(state.notesThisRun);

                setUiState((prev) => ({
                  ...prev,
                  isLevelCleared: true,
                  isGameOver: false,
                  isLevelFailed: false,
                  starsEarned: stars,
                  notes: state.notesThisRun,
                  score: state.score,
                  height: state.height,
                }));
                return;
              }

              // Crumbling platform trigger
              if (p.type === 'crumbling_wood' && p.crumbleTimer === undefined) {
                p.crumbleTimer = 28; // 0.5s before crumbling
              }

              // Check Rhythm Beat Timing
              const beatInterval = (60 / state.bpm) * 1000;
              const timeSinceLastBeat = (Date.now() - state.lastBeatPulse) % beatInterval;
              const isPerfectRhythm = timeSinceLastBeat < 140 || timeSinceLastBeat > beatInterval - 140;

              if (isPerfectRhythm) {
                state.combo += 1;
                state.perfectJumps += 1;
                const comboBonus = state.combo * 50;
                state.score += 100 + comboBonus;

                audioEngine.playKalimbaBounce(state.combo, true);

                const isRu = langRef.current === 'ru';
                state.popups.push({
                  id: `pop-perf-${Date.now()}`,
                  x: player.x,
                  y: player.y - 30,
                  text: isRu ? 'ИДЕАЛЬНО! ' : 'PERFECT! ',
                  subtext: isRu ? `Комбо x${state.combo}` : `Combo x${state.combo}`,
                  color: '#f59e0b',
                  life: 50,
                  maxLife: 50,
                });
              } else {
                state.combo = 1;
                state.score += 50;
                if (p.type === 'bouncy_pillow') {
                  audioEngine.playPillowBounce();
                } else {
                  audioEngine.playKalimbaBounce(1, false);
                }
              }

              // Determine Jump Bounce Velocity
              let bounceVel = -13.5;
              if (p.type === 'bouncy_pillow') {
                bounceVel = -18.5; // mega jump
                player.squash = 0.55; // strong compress
              } else {
                player.squash = 0.72;
              }

              player.vy = bounceVel;
              p.touched = true;
              p.bounceOffset = p.type === 'bouncy_pillow' ? 11 : 6;
              if (p.type === 'bouncy_pillow') {
                state.screenShake = Math.max(state.screenShake, 4.5);
                state.shockwaves.push({ x: player.x + player.width / 2, y: p.y + 4, r: 8, maxR: 68, alpha: 0.9, color: '#FFCAD4' });
                if (tutorialStepRef.current === 3) {
                  updateTutorialStep(4);
                  onCompleteTutorial();
                  setTimeout(() => {
                    if (tutorialStepRef.current === 4) updateTutorialStep(0);
                  }, 4200);
                }
              } else if (isPerfectRhythm) {
                state.shockwaves.push({ x: player.x + player.width / 2, y: p.y + 4, r: 6, maxR: 48, alpha: 0.75, color: '#FFBE2E' });
              }

              // Cloud platform breaks after jump & starts regeneration timer
              if (p.type === 'cloud_tea') {
                p.opacity = 0;
                p.respawnTimer = 160; // ~2.6s restoration timer
                p.maxRespawnTimer = 160;
                audioEngine.playCrumbleSound();
                for (let i = 0; i < 8; i++) {
                  state.particles.push({
                    x: p.x + p.width / 2,
                    y: p.y + 10,
                    vx: (Math.random() - 0.5) * 4,
                    vy: (Math.random() - 0.5) * 3,
                    size: 8 + Math.random() * 6,
                    alpha: 0.8,
                    color: '#fbcfe8',
                    life: 25,
                    maxLife: 25,
                    type: 'dust',
                  });
                }
              }

              // Collect item on platform if present
              if (p.item && !p.itemCollected) {
                p.itemCollected = true;
                collectItem(p.item, p.x + p.width / 2, p.y - 20);
              }
            }
          });
        }

        // Fall below bottom screen check (Tutorial safety net + God Mode + Fall Saves)
        if (player.y > state.cameraY + height + 50) {
          if (godModeRef.current || tutorialStepRef.current === 1 || tutorialStepRef.current === 2 || tutorialStepRef.current === 3) {
            player.y = state.cameraY + height - 70;
            player.vy = -16.5;
          } else if (state.isLevelMode) {
            // Level Mode: Immediately fail on falling without rescue cloud
            state.isPlaying = false;
            state.isLevelFailed = true;
            onRunCompleted();
            audioEngine.playLevelFailedSound();
            setUiState((prev) => ({
              ...prev,
              isLevelFailed: true,
              isGameOver: false,
              isLevelCleared: false,
              levelFailReason: 'fall',
              score: state.score,
              height: state.height,
              notes: state.notesThisRun,
            }));
            return;
          } else if (state.fallSavesRemaining > 0) {
            // SAFE CATCH: Cozy tea cloud catches player
            state.fallSavesRemaining -= 1;
            // Find lowest platform above state.cameraY + height - 200
            const safePlatform = state.platforms.find(
              (p) => p.y > state.cameraY + height - 300 && p.opacity > 0
            );

            if (safePlatform) {
              player.x = safePlatform.x + safePlatform.width / 2 - player.width / 2;
              player.y = safePlatform.y - 100;
              player.vy = -10;
            } else {
              player.y = state.cameraY + height - 300;
              player.vy = -12;
            }

            const isRu = langRef.current === 'ru';
            state.popups.push({
              id: `save-${Date.now()}`,
              x: width / 2 - 80,
              y: state.cameraY + height / 2,
              text: isRu ? 'Уютный спасительный облак! ' : 'Cozy rescue cloud! ',
              subtext: `${isRu ? 'Осталось спасений' : 'Saves left'}: ${state.fallSavesRemaining}`,
              color: '#38bdf8',
              life: 70,
              maxLife: 70,
            });
          } else {
            // Game Over
            state.isPlaying = false;
            onRunCompleted();
            setUiState((prev) => ({
              ...prev,
              isGameOver: true,
              score: state.score,
              height: state.height,
            }));
          }
        }

        // Filter out dead platforms & particles (keep regenerating platforms!)
        state.platforms = state.platforms.filter(
          (p) => p.y < state.cameraY + height + 100 && (p.opacity > 0 || (p.respawnTimer !== undefined && p.respawnTimer > 0))
        );
        state.hazards = state.hazards.filter((h) => h.y < state.cameraY + height + 100);

        // Cap particles + decay bounceOffset + record motion trail
        if (state.particles.length > 90) {
          state.particles.splice(0, state.particles.length - 90);
        }
        state.platforms.forEach((pl) => {
          if (pl.bounceOffset && pl.bounceOffset > 0.15) pl.bounceOffset *= 0.78;
          else if (pl.bounceOffset) pl.bounceOffset = 0;
        });
        if (player.vy < -12.5 || state.rocketTimer > 0 || state.teaBoostTimer > 0 || state.combo >= 3) {
          state.playerTrail.push({
            x: player.x + player.width / 2,
            y: player.y + player.height / 2,
            alpha: 0.45,
            color: state.rocketTimer > 0 ? '#FF7E6B' : state.teaBoostTimer > 0 ? '#FB923C' : state.combo >= 3 ? '#FFBE2E' : '#FFCAD4',
          });
          if (state.playerTrail.length > 8) state.playerTrail.shift();
        }
        state.playerTrail = state.playerTrail.filter((tr) => {
          tr.alpha *= 0.84;
          return tr.alpha > 0.04;
        });

        // Update particles
        state.particles.forEach((pt) => {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.life -= 1;
          pt.alpha = pt.life / pt.maxLife;
        });
        state.particles = state.particles.filter((pt) => pt.life > 0);
        if (state.particles.length > 45) {
          state.particles = state.particles.slice(-45);
        }

        // Update popups
        state.popups.forEach((pop) => {
          pop.y -= 0.8;
          pop.life -= 1;
        });
        state.popups = state.popups.filter((pop) => pop.life > 0);

        // Decrement effects
        if (state.glitchTime > 0) state.glitchTime -= 1;
        if (state.rainEffectTime > 0) state.rainEffectTime -= 1;
        if (state.stormFlashTimer > 0) state.stormFlashTimer -= 1;

        // Biome Transition Check & Toast Trigger
        const currentBiomeIdx = SKY_PHASES.findIndex(
          (s) => state.height >= s.minHeight && state.height < s.maxHeight
        );
        const activeBiomeIdx = currentBiomeIdx !== -1 ? currentBiomeIdx : SKY_PHASES.length - 1;

        if (activeBiomeIdx !== state.lastBiomeIndex) {
          state.lastBiomeIndex = activeBiomeIdx;
          const isRu = langRef.current === 'ru';
          const localizedBiomes = translations[langRef.current].biomes;
          const phaseInfo = localizedBiomes[activeBiomeIdx] || localizedBiomes[0];
          audioEngine.playPerfectChime();
          state.biomeToast = {
            title: ` ${isRu ? 'Новый Биом' : 'New Biome'}: ${phaseInfo.name} `,
            desc: phaseInfo.desc,
            life: 140,
            maxLife: 140,
          };
        }

        if (state.biomeToast && state.biomeToast.life > 0) {
          state.biomeToast.life -= 1;
        }
      };

      const render = (timestamp: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (!lastTime) lastTime = timestamp;
        let frameTime = timestamp - lastTime;
        lastTime = timestamp;

        // Clamp frameTime (0ms to 100ms) to avoid physics explosion during tab blur or lag spikes
        if (frameTime > 100) frameTime = 100;
        if (frameTime < 0) frameTime = 0;

        const state = gameStateRef.current;
        const { width, height, dpr } = viewportRef.current;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (state.isPlaying && !state.isPaused) {
          accumulator += frameTime;
          let ticks = 0;
          while (accumulator >= FIXED_STEP && ticks < 5) {
            updatePhysics(width, height);
            accumulator -= FIXED_STEP;
            ticks++;
          }
          if (ticks >= 5) {
            accumulator = 0; // Prevent spiral of death if system lags
          }

          const activeBiomeIdx = Math.max(
            0,
            SKY_PHASES.findIndex((s) => state.height >= s.minHeight && state.height < s.maxHeight)
          );

          // Throttled React state update (~12 FPS) to eliminate main-thread layout thrashing & stutter during movement
          const now = performance.now();
          if (
            now - lastUiSyncRef.current > 75 ||
            !state.isPlaying ||
            state.shieldActive !== lastUiShieldRef.current
          ) {
            lastUiSyncRef.current = now;
            lastUiShieldRef.current = state.shieldActive;
            setUiState((prev) => ({
              ...prev,
              score: state.score,
              height: Math.floor(state.height),
              combo: state.combo,
              notes: state.notesThisRun,
              phaseName: SKY_PHASES[activeBiomeIdx !== -1 ? activeBiomeIdx : 0].name,
              isGameOver: !state.isPlaying,
              fallSavesLeft: state.fallSavesRemaining,
              hasStarted: true,
              shieldActive: state.shieldActive,
              coffeeSeconds: Math.ceil(state.teaBoostTimer / 60),
              magnetSeconds: Math.ceil(state.magnetTimer / 60),
              rocketSeconds: Math.ceil(state.rocketTimer / 60),
              slowMoSeconds: Math.ceil(state.slowMoTimer / 60),
              isLevelMode: state.isLevelMode,
              levelId: state.levelId,
              targetLevelHeight: state.targetLevelHeight,
              totalLevelNotes: state.totalLevelNotes,
            }));
          }
        } else {
          lastTime = timestamp;
          accumulator = 0;
        }
      // --- 2. RENDERING SCENE ---
      const renderNow = performance.now();
      ctx.clearRect(0, 0, width, height);

      // 2.1 Multi-layer Low-Contrast Parallax Atmosphere (Screen Space)
      drawParallaxAtmosphere(ctx, width, height, state.cameraY, state.height, renderNow);

      // Smooth Camera Zoom-Out during high-speed Coffee Boost / Rocket Flight
      const targetZoom = state.teaBoostTimer > 0 || state.rocketTimer > 0 ? 0.90 : 1.0;
      state.cameraZoom += (targetZoom - state.cameraZoom) * 0.08;

      ctx.save();
      let shakeX = 0;
      let shakeY = 0;
      if (state.screenShake > 0.15) {
        shakeX = (Math.random() - 0.5) * state.screenShake * 2;
        shakeY = (Math.random() - 0.5) * state.screenShake * 2;
        state.screenShake *= 0.85;
      } else {
        state.screenShake = 0;
      }
      if (Math.abs(state.cameraZoom - 1) > 0.002) {
        ctx.translate(width / 2, height / 2);
        ctx.scale(state.cameraZoom, state.cameraZoom);
        ctx.translate(-width / 2, -height / 2);
      }
      ctx.translate(shakeX, -state.cameraY + shakeY);

      // Draw Platforms
      state.platforms.forEach((p) => {
        ctx.save();
        if (p.bounceOffset) {
          ctx.translate(0, p.bounceOffset);
        }
        if (p.respawnTimer !== undefined && p.respawnTimer > 0) {
          const maxT = p.maxRespawnTimer || 160;
          const ratio = 1 - p.respawnTimer / maxT;
          const cx = p.x + p.width / 2;
          const cy = p.y + p.height / 2;
          ctx.globalAlpha = 0.35 + ratio * 0.45;
          ctx.strokeStyle = '#7DD3FC';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.width, p.height, 10);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(cx, cy, 10, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          return;
        }

        drawTactilePlatform(ctx, p, renderNow);

        // Draw Tactile Vector Collectible Item (3 Note Tiers & Custom Power-Up Artifacts)
        if (p.item && !p.itemCollected) {
          drawCollectibleItem(ctx, p.item, p.x + p.width / 2, p.y - 22, renderNow);
        }

        ctx.restore();
      });

      // Draw Tactile Flat 2.5D Hazards (Rain Cloud, Storm Cloud, VHS Cassette)
      state.hazards.forEach((h) => {
        drawTactileHazard(ctx, h, renderNow);
      });

      const p = state.player;
      const pCx = p.x + p.width / 2;
      const pCy = p.y + p.height / 2;

      // Active Power-Up Energy Sphere & Circular Timers
      if (state.shieldActive) {
        drawActiveShieldSphere(ctx, pCx, pCy, renderNow);
      }

      if (state.teaBoostTimer > 0) {
        drawCircularBonusTimer(ctx, pCx, pCy, state.teaBoostTimer / 170, '#FB923C', 38);
      } else if (state.rocketTimer > 0) {
        drawCircularBonusTimer(ctx, pCx, pCy, state.rocketTimer / 180, '#FF7E6B', 38);
      } else if (state.magnetTimer > 0) {
        drawCircularBonusTimer(ctx, pCx, pCy, state.magnetTimer / 300, '#C084FC', 38);
      } else if (state.slowMoTimer > 0) {
        drawCircularBonusTimer(ctx, pCx, pCy, state.slowMoTimer / 420, '#34D399', 38);
      }

      // Draw glowing motion trail behind player on fast ascents, coffee boost & combos
      if (state.playerTrail.length > 0) {
        state.playerTrail.forEach((tr, idx) => {
          ctx.save();
          ctx.globalAlpha = tr.alpha * 0.65;
          ctx.fillStyle = state.teaBoostTimer > 0 ? '#FB923C' : tr.color;
          ctx.beginPath();
          ctx.arc(tr.x, tr.y + 4, 8 + idx * 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      ctx.save();
      const coffeeVibX = state.teaBoostTimer > 0 ? Math.sin(renderNow * 0.09) * 2.1 : 0;
      const coffeeVibY = state.teaBoostTimer > 0 ? Math.cos(renderNow * 0.11) * 1.5 : 0;
      ctx.translate(pCx + coffeeVibX, pCy + coffeeVibY);

      // Volume-preserving Squash & Stretch + Smooth Flight Tilt
      const tilt = Math.max(-0.24, Math.min(0.24, p.vx * 0.028));
      const stretchX = 1 / Math.sqrt(Math.max(0.45, p.squash));
      ctx.rotate(tilt);
      ctx.scale((p.facing === 'left' ? -1 : 1) * stretchX, p.squash);

      drawCharacterModel(ctx, selectedCharacter, p.vy, { withHalo: true, timeMs: renderNow });

      ctx.restore();

      // Draw Floating Biome Toast Banner Announcement
      if (state.biomeToast && state.biomeToast.life > 0) {
        ctx.save();
        const progress = state.biomeToast.life / state.biomeToast.maxLife;
        const alpha = Math.min(1, Math.sin(progress * Math.PI) * 1.5);
        ctx.globalAlpha = alpha;

        const bannerW = Math.min(width - 40, 320);
        const bannerH = 52;
        const bannerX = (width - bannerW) / 2;
        const bannerY = state.cameraY + 54;

        // Shadow & Backdrop
        ctx.fillStyle = 'rgba(21, 22, 36, 0.94)';
        ctx.beginPath();
        ctx.roundRect(bannerX, bannerY, bannerW, bannerH, 16);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 202, 212, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFCAD4';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText(state.biomeToast.title, width / 2, bannerY + 22);

        ctx.fillStyle = '#9E8FB2';
        ctx.font = '11px sans-serif';
        ctx.fillText(state.biomeToast.desc, width / 2, bannerY + 40);

        ctx.restore();
      }

      // Update & Draw Bounce Shockwaves
      if (state.shockwaves.length > 0) {
        state.shockwaves = state.shockwaves.filter((sw) => {
          sw.r += (sw.maxR - sw.r) * 0.22;
          sw.alpha *= 0.86;
          if (sw.alpha <= 0.04) return false;
          ctx.save();
          ctx.globalAlpha = sw.alpha;
          ctx.strokeStyle = sw.color;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(sw.x, sw.y, sw.r, sw.r * 0.38, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          return true;
        });
      }

      // Draw Particles (Shards, 4-point Stars, Smoke, Sparks)
      state.particles.forEach((pt) => {
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        if (pt.type === 'shard') {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.life * 0.25);
          ctx.strokeStyle = '#151828';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, -pt.size);
          ctx.lineTo(pt.size * 0.8, pt.size * 0.7);
          ctx.lineTo(-pt.size * 0.8, pt.size * 0.4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (pt.type === 'sparkle') {
          ctx.translate(pt.x, pt.y);
          const s = pt.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Draw Crisp Floating Combat Text Popups (Clamped inside screen margins)
      state.popups.forEach((pop) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (pop.life / pop.maxLife) * 1.4);
        ctx.textAlign = 'center';
        const clampedX = Math.max(84, Math.min(width - 84, pop.x));
        ctx.font = '900 17px "Fredoka", "Nunito", sans-serif';
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = '#151828';
        ctx.lineJoin = 'round';
        ctx.strokeText(pop.text, clampedX, pop.y);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, clampedX, pop.y);
        if (pop.subtext) {
          ctx.font = '800 12px "Nunito", sans-serif';
          ctx.lineWidth = 3.5;
          ctx.strokeText(pop.subtext, clampedX, pop.y + 16);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(pop.subtext, clampedX, pop.y + 16);
        }
        ctx.restore();
      });

      // Draw Screen Glitch Filter overlay if active (restricting top 30% view)
      if (state.glitchTime > 0) {
        ctx.save();
        const topBarHeight = height * 0.3;

        // Dark retro CRT Static noise block covering top 30% of screen view
        ctx.fillStyle = 'rgba(15, 10, 25, 0.94)';
        ctx.fillRect(0, state.cameraY, width, topBarHeight);

        // Animated VHS Scanlines across top 30% region
        ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
        for (let y = 0; y < topBarHeight; y += 4) {
          ctx.fillRect(0, state.cameraY + y, width, 2);
        }

        // Horizontal chromatic glitch jitter bars
        const jitterY = (Date.now() / 2) % topBarHeight;
        ctx.fillStyle = 'rgba(6, 182, 212, 0.6)';
        ctx.fillRect(0, state.cameraY + jitterY, width, 6);

        ctx.fillStyle = 'rgba(244, 63, 94, 0.6)';
        ctx.fillRect(0, state.cameraY + ((jitterY + 12) % topBarHeight), width, 4);

        // Retro VHS HUD overlay text
        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(
          langRef.current === 'ru' ? 'ВОСПР ▶ 0:42:18 [VHS СИГНАЛ: ОШИБКА]' : 'PLAY ▶ 0:42:18 [VHS SCAN SIGNAL ERROR]',
          14,
          state.cameraY + 24
        );

        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(' ОБЗОР СВЕРХУ ОГРАНИЧЕН 30% ', 14, state.cameraY + 44);

        // Gradient fade out at bottom edge of 30% overlay bar
        const grad = ctx.createLinearGradient(0, state.cameraY + topBarHeight - 16, 0, state.cameraY + topBarHeight);
        grad.addColorStop(0, 'rgba(15, 10, 25, 0.94)');
        grad.addColorStop(1, 'rgba(15, 10, 25, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, state.cameraY + topBarHeight - 16, width, 16);

        ctx.restore();
      }

      ctx.restore(); // Restore camera transform

      // Slanted Rain Storm Overlay (Screen Space)
      if (state.rainEffectTime > 0) {
        const rainIntensity = Math.min(1, state.rainEffectTime / 45);
        drawRainStormOverlay(ctx, width, height, rainIntensity, renderNow);
      }

      // Dramatic Lightning Flash on Storm Cloud Hit (Screen Space)
      if (state.stormFlashTimer > 0) {
        drawStormLightningFlash(ctx, width, height, state.stormFlashTimer / 22, renderNow);
      }

      // Speed Lines Overlay during Coffee Boost or Rocket Flight (Screen Space)
      if (state.teaBoostTimer > 0 || state.rocketTimer > 0) {
        const boostIntensity = state.rocketTimer > 0 ? 1.0 : Math.min(1, state.teaBoostTimer / 45);
        drawSpeedLinesOverlay(ctx, width, height, boostIntensity, renderNow);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [selectedCharacter, onCollectNotes, onUpdateScore]);

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[500px] bg-[#151624] select-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" />

      {/* CLEAN TACTILE FLAT 2.5D HUD */}
      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-start justify-between pointer-events-none z-40">
        {/* Top-Left: Bold Stroked Altitude Counter + Rescue Clouds (hidden on start screen) */}
        <div className="flex flex-col items-start gap-1">
          {uiState.hasStarted && (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-bold text-3xl sm:text-4xl leading-none text-[#FFFDF5] hud-text-stroke tracking-tight">
                  {uiState.height}
                  <span className="text-lg sm:text-xl text-[#FFBE2E] ml-0.5">{t.meters}</span>
                </span>
              </div>
              {!uiState.isLevelMode && (
                <div className="flex items-center gap-1 bg-[#1C2036] border-2 border-[#151828] px-2 py-0.5 rounded-full shadow-[0_3px_0_#151828]">
                  <RescueCloudIcon className="w-4 h-4" />
                  <span className="text-[11px] font-black text-[#BAE6FD]">x{uiState.fallSavesLeft}</span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Top-Right: Pulsing Note Counter + Audio Toggle + Tactile Pause Button */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Note Counter Pill (pulses on every pickup) */}
          <button
            key={notePulseKey}
            onClick={onOpenShop}
            className="animate-note-pulse btn-tactile px-3 py-1.5 bg-[#242942] hover:bg-[#2E3554] rounded-2xl flex items-center gap-1.5 cursor-pointer"
            title={t.shopTitle}
          >
            <LofiNoteIcon className="w-5 h-5" />
            <span className="font-display font-bold text-base text-[#FFBE2E] leading-none">
              {notesCollected}
            </span>
          </button>

          {/* Audio Toggle */}
          <button
            onClick={onToggleAudio}
            className={`btn-tactile w-10 h-10 rounded-2xl flex items-center justify-center cursor-pointer ${
              isAudioPlaying
                ? 'bg-[#FF7E6B] text-[#151828]'
                : 'bg-[#242942] text-[#94A3B8]'
            }`}
            title={isAudioPlaying ? t.musicOff : t.musicOn}
          >
            {isAudioPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* How to Play Guide Button (shown on start screen) */}
          {!uiState.hasStarted && (
            <button
              onClick={onOpenHelp}
              className="btn-tactile w-10 h-10 bg-[#38BDF8] text-[#151828] rounded-2xl flex items-center justify-center cursor-pointer"
              title={lang === 'ru' ? 'Как играть' : 'How to Play'}
            >
              <HelpCircle className="w-5 h-5" />
            </button>
          )}

          {/* Tactile Pause Button (shown during active run) */}
          {uiState.hasStarted && (
            <button
              onClick={() => {
                onOpenMenu({
                  height: gameStateRef.current.height,
                  notes: gameStateRef.current.notesThisRun,
                  score: gameStateRef.current.score,
                });
              }}
              className="btn-tactile w-10 h-10 bg-[#FFBE2E] text-[#151828] rounded-2xl flex items-center justify-center cursor-pointer"
              title={t.menuTitle}
            >
              <PauseBarsIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* COMPACT STAGE / LEVEL PROGRESS BAR (RESTORED FOR BOTH MODES) */}
      {uiState.hasStarted && !uiState.isGameOver && !uiState.isLevelCleared && !uiState.isLevelFailed && (
        <div className="absolute top-16 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm card-tactile px-3 py-1.5 rounded-2xl pointer-events-none z-20">
          {uiState.isLevelMode ? (
            (() => {
              const lvl = getLevelDef(uiState.levelId);
              const currentBoundedHeight = Math.min(uiState.height, lvl.targetHeight);
              const progressPct = Math.min(100, Math.round((currentBoundedHeight / Math.max(1, lvl.targetHeight)) * 100));
              return (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px] font-black text-[#FFFDF5]">
                    <span className="truncate">{lang === 'ru' ? lvl.nameRu : lvl.nameEn}</span>
                    <span className="text-[#FFBE2E]">{progressPct}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#121524] rounded-full overflow-hidden border border-[#151828]">
                    <div
                      className="h-full bg-[#34D399] transition-all duration-200 rounded-full"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              );
            })()
          ) : (
            (() => {
              const loc = getLocationProgress(uiState.height);
              const curName = lang === 'ru' ? loc.current.nameRu : loc.current.nameEn;
              const nextName = lang === 'ru' ? loc.next.nameRu : loc.next.nameEn;
              const loopBadge = loc.loop > 1 ? ` (x${loc.loop})` : '';
              return (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px] font-black gap-2">
                    <span className="text-[#FFFDF5] truncate">
                      {loc.index + 1}/{ENDLESS_LOCATIONS.length} • {curName}{loopBadge}
                    </span>
                    <span className="shrink-0" style={{ color: loc.current.accent }}>
                      → {nextName} ({loc.nextMilestoneHeight}{t.meters})
                    </span>
                  </div>
                  <div className="relative w-full h-2.5 bg-[#121524] rounded-full overflow-hidden border border-[#151828]">
                    <div
                      className="h-full transition-all duration-200 rounded-full"
                      style={{
                        width: `${loc.pctToNext}%`,
                        backgroundColor: loc.current.accent,
                      }}
                    />
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* ACTIVE POWER-UP TIMERS (TACTILE PILLS + LINEAR BAR) */}
      <div className="absolute top-24 left-3 pointer-events-none flex flex-col gap-1.5 z-20">
        {uiState.shieldActive && (
          <div className="card-tactile bg-[#0EA5E9] px-2.5 py-1 rounded-xl text-[#151828] text-[11px] font-black flex items-center gap-1.5">
            <EnergyShieldIcon className="w-4 h-4" />
            <span>{t.shieldLabel}</span>
          </div>
        )}

        {uiState.coffeeSeconds > 0 && (
          <div className="card-tactile bg-[#F97316] px-2.5 py-1 rounded-xl text-[#151828] text-[11px] font-black flex items-center gap-1.5">
            <EspressoBoostIcon className="w-4 h-4" />
            <span>{uiState.coffeeSeconds}{t.secondsSuffix}</span>
          </div>
        )}

        {uiState.magnetSeconds > 0 && (
          <div className="card-tactile bg-[#C084FC] px-2.5 py-1 rounded-xl text-[#151828] text-[11px] font-black flex items-center gap-1.5">
            <span>{t.magnetLabel} {uiState.magnetSeconds}{t.secondsSuffix}</span>
          </div>
        )}

        {uiState.rocketSeconds > 0 && (
          <div className="card-tactile bg-[#FF7E6B] px-2.5 py-1 rounded-xl text-[#151828] text-[11px] font-black flex items-center gap-1.5">
            <span>{t.rocketLabel} {uiState.rocketSeconds}{t.secondsSuffix}</span>
          </div>
        )}

        {uiState.slowMoSeconds > 0 && (
          <div className="card-tactile bg-[#34D399] px-2.5 py-1 rounded-xl text-[#151828] text-[11px] font-black flex items-center gap-1.5">
            <span>{t.slowMoLabel} {uiState.slowMoSeconds}{t.secondsSuffix}</span>
          </div>
        )}
      </div>

      {/* RHYTHM COMBO RING BADGE */}
      {uiState.combo > 1 && uiState.hasStarted && !uiState.isGameOver && (
        <div className="absolute top-32 right-3 pointer-events-none z-20">
          <div className="card-tactile bg-[#FFBE2E] text-[#151828] font-display font-bold px-3 py-1 rounded-xl text-xs flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.combo} x{uiState.combo}</span>
          </div>
        </div>
      )}

      {/* INTERACTIVE 4-STEP TUTORIAL BANNER (DURING FIRST RUN) */}
      {uiState.hasStarted && !uiState.isGameOver && !uiState.isLevelCleared && !uiState.isLevelFailed && tutorialStep > 0 && (
        <div className="absolute bottom-16 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm z-30 pointer-events-auto">
          <div className="panel-tactile animate-modal-pop rounded-2xl px-3.5 py-2.5 bg-[#1C2036] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="px-1.5 py-0.5 rounded-md bg-[#34D399] text-[#151828] text-[10px] font-black uppercase">
                  {lang === 'ru' ? `Шаг ${tutorialStep}/4` : `Step ${tutorialStep}/4`}
                </span>
                <span className="font-display font-bold text-xs text-[#FFBE2E]">
                  {tutorialStep === 1
                    ? lang === 'ru' ? 'Управление' : 'Controls'
                    : tutorialStep === 2
                    ? lang === 'ru' ? 'Собирай ноты' : 'Collect Notes'
                    : tutorialStep === 3
                    ? lang === 'ru' ? 'Подушка-батут' : 'Bouncy Pillow'
                    : lang === 'ru' ? 'Полезно знать!' : 'Pro Tip!'}
                </span>
              </div>
              <div className="text-xs font-extrabold text-[#FFFDF5] leading-snug">
                {tutorialStep === 1
                  ? lang === 'ru'
                    ? 'Двигайся влево/вправо: клавиши A/D, стрелки или свайп.'
                    : 'Move left/right with A/D, arrow keys, or swipe.'
                  : tutorialStep === 2
                  ? lang === 'ru'
                    ? 'Подбери золотую ноту — за них открываются новые скины!'
                    : 'Grab a golden note to unlock new character skins!'
                  : tutorialStep === 3
                  ? lang === 'ru'
                    ? 'Прыгни на розовую подушку — она подбросит высоко вверх!'
                    : 'Bounce on the pink pillow for a super high leap!'
                  : lang === 'ru'
                  ? 'Края экрана сквозные, а 3 облачка спасут от падения. Удачи!'
                  : 'Screen edges wrap around, and 3 clouds save falls. Good luck!'}
              </div>
            </div>
            <button
              onClick={() => {
                updateTutorialStep(0);
                onCompleteTutorial();
              }}
              className="btn-tactile px-2.5 py-1.5 rounded-xl bg-[#2E3554] text-[#CBD5E1] text-[10px] font-black cursor-pointer shrink-0 uppercase"
            >
              {lang === 'ru' ? 'Ок' : 'Skip'}
            </button>
          </div>
        </div>
      )}

      {/* JUST-IN-TIME CONTEXTUAL HINT / LEVEL TIP BANNER */}
      {uiState.hasStarted && !uiState.isGameOver && !uiState.isLevelCleared && !uiState.isLevelFailed && activeHint && tutorialStep === 0 && (
        <div className="absolute bottom-16 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm z-30 pointer-events-none">
          <div className="panel-tactile animate-modal-pop rounded-2xl px-3.5 py-2.5 bg-[#1C2036] flex items-center gap-3">
            <div
              className="w-2.5 self-stretch rounded-full shrink-0"
              style={{ backgroundColor: activeHint.accent }}
            />
            <div className="min-w-0">
              <div className="font-display font-bold text-xs" style={{ color: activeHint.accent }}>
                {activeHint.title}
              </div>
              <div className="text-xs font-extrabold text-[#FFFDF5] leading-snug">
                {activeHint.text}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* START SCREEN OVERLAY */}
      {!uiState.hasStarted && (
        <div className="absolute inset-0 bg-[#151624]/85  flex flex-col items-center justify-center text-center p-4 pb-16 sm:p-6 sm:pb-16 text-[#F5F5F0] z-30 select-none overflow-y-auto">
          {/* VK User Greeting Pill */}
          {vkProfile && (
            <div className="mb-3 flex items-center gap-2 bg-[#1E2030]/90 border border-white/10 px-3 py-1.5 rounded-full shadow-md">
              {vkProfile.avatarUrl ? (
                <img
                  src={vkProfile.avatarUrl}
                  alt={vkProfile.fullName}
                  className="w-6 h-6 rounded-full object-cover border border-[#FFCAD4]/40"
                />
              ) : (
                <span className="text-sm"></span>
              )}
              <span className="text-xs font-bold text-[#FFCAD4]">{vkProfile.firstName || vkProfile.fullName}</span>
              <span className="text-[11px] text-[#9E8FB2]">• {notesCollected} </span>
            </div>
          )}

          {/* Logo & Live Character Showcase (triple-click opens DEV admin panel) */}
          <div
            onClick={() => {
              const now = Date.now();
              if (now - logoClickRef.current.last < 600) {
                logoClickRef.current.count += 1;
              } else {
                logoClickRef.current.count = 1;
              }
              logoClickRef.current.last = now;
              if (logoClickRef.current.count >= 3) {
                logoClickRef.current.count = 0;
                onOpenDev();
              }
            }}
            className="relative flex items-center justify-center mb-3 cursor-pointer"
          >
            <VinylLogoIcon className="w-16 h-16 animate-[spin_14s_linear_infinite] opacity-90 drop-shadow-[0_0_16px_rgba(255,202,212,0.35)]" />
            <div className="-ml-4 bg-[#1E2030]/90 rounded-2xl p-1 border border-[#FFCAD4]/40 shadow-xl">
              <CharacterAvatar characterId={selectedCharacter} size={58} animated />
            </div>
          </div>
          
          <h1 className="font-serif italic text-2xl sm:text-3xl font-bold mb-1 tracking-tight text-[#FFCAD4]">
            {t.gameTitle}
          </h1>
          <p className="text-[#9E8FB2] text-xs max-w-sm mb-4">
            {lang === 'ru' ? 'Выберите режим для старта:' : 'Choose game mode to start:'}
          </p>

          {/* Prominent Mode Selection Buttons (Not a slidebar, distinct buttons) */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm mb-5">
            {/* Button 1: Endless Mode */}
            <button
              onClick={() => onSelectMode('endless')}
              className={`p-3 rounded-2xl font-bold text-left transition-all duration-200 border cursor-pointer flex flex-col justify-between relative overflow-hidden shadow-lg ${
                !uiState.isLevelMode
                  ? 'bg-gradient-to-br from-[#E29587]/30 via-[#232538] to-[#1E2030] text-white border-[#FFCAD4] shadow-[#FFCAD4]/15 ring-2 ring-[#FFCAD4]/60 scale-102'
                  : 'bg-[#1E2030]/90 text-[#8D99AE] border-white/10 hover:border-white/25 hover:bg-[#232538] hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <EndlessModeIcon className="w-8 h-8" />
                {!uiState.isLevelMode && (
                  <span className="text-[10px] uppercase font-black tracking-wider bg-[#FFCAD4] text-[#2B2D42] px-2 py-0.5 rounded-full">
                    {lang === 'ru' ? 'Активен' : 'Active'}
                  </span>
                )}
              </div>
              <div>
                <div className={`text-xs sm:text-sm font-extrabold ${!uiState.isLevelMode ? 'text-[#FFCAD4]' : 'text-white'}`}>
                  {lang === 'ru' ? 'Бесконечный' : 'Endless Mode'}
                </div>
                <div className="text-[10px] text-[#8D99AE] mt-0.5 leading-tight">
                  {lang === 'ru' ? 'Свободный подъём & Lo-Fi' : 'Free ascent & Lo-Fi vibe'}
                </div>
              </div>
            </button>

            {/* Button 2: Levels Mode */}
            <button
              onClick={() => onSelectMode('levels')}
              className={`p-3 rounded-2xl font-bold text-left transition-all duration-200 border cursor-pointer flex flex-col justify-between relative overflow-hidden shadow-lg ${
                uiState.isLevelMode
                  ? 'bg-gradient-to-br from-[#E29587]/30 via-[#232538] to-[#1E2030] text-white border-[#FFCAD4] shadow-[#FFCAD4]/15 ring-2 ring-[#FFCAD4]/60 scale-102'
                  : 'bg-[#1E2030]/90 text-[#8D99AE] border-white/10 hover:border-white/25 hover:bg-[#232538] hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <LevelsModeIcon className="w-8 h-8" />
                {uiState.isLevelMode && (
                  <span className="text-[10px] uppercase font-black tracking-wider bg-[#FFCAD4] text-[#2B2D42] px-2 py-0.5 rounded-full">
                    {lang === 'ru' ? 'Активен' : 'Active'}
                  </span>
                )}
              </div>
              <div>
                <div className={`text-xs sm:text-sm font-extrabold ${uiState.isLevelMode ? 'text-[#FFCAD4]' : 'text-white'}`}>
                  {lang === 'ru' ? '12 Уровней' : '12 Levels'}
                </div>
                <div className="text-[10px] text-[#8D99AE] mt-0.5 leading-tight">
                  {lang === 'ru' ? 'Испытания и 3 звезды' : 'Challenges & 3 stars'}
                </div>
              </div>
            </button>
          </div>

          {/* MODE CONTENT */}
          {uiState.isLevelMode ? (
            /* LEVELS MODE - MINIMALIST 1..12 BUTTONS WITHOUT TEXT DESCRIPTIONS */
            <div className="flex flex-col items-center w-full max-w-sm">
              {/* Minimalist 12 Level Buttons Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-2.5 w-full mb-5 bg-[#1E2030]/90 p-3.5 rounded-2xl border border-white/10 shadow-inner">
                {LEVELS.map((lvl) => {
                  const record = levelProgress[lvl.id];
                  const isUnlocked = lvl.id === 1 || record?.unlocked || !!levelProgress[lvl.id - 1]?.completed;
                  const starsCount = record?.stars || 0;
                  const isCurrent = uiState.levelId === lvl.id;
                  const isCompleted = starsCount > 0 || !!record?.completed;

                  return (
                    <button
                      key={lvl.id}
                      disabled={!isUnlocked}
                      onClick={() => {
                        if (isUnlocked) {
                          onSelectLevelId(lvl.id);
                        }
                      }}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all duration-150 border cursor-pointer ${
                        !isUnlocked
                          ? 'bg-black/30 border-white/5 opacity-35 cursor-not-allowed text-white/20'
                          : isCurrent
                          ? 'bg-gradient-to-b from-[#FFCAD4] to-[#E29587] text-[#2B2D42] border-[#FFCAD4] shadow-md shadow-[#FFCAD4]/25 scale-105 font-black'
                          : isCompleted
                          ? 'bg-[#232538] hover:bg-[#2B2D42] text-white border-amber-400/50 hover:border-amber-400'
                          : 'bg-[#232538] hover:bg-[#2B2D42] text-white/90 border-white/10 hover:border-[#FFCAD4]/60'
                      }`}
                    >
                      {!isUnlocked ? (
                        <Lock className="w-4 h-4 text-white/30" />
                      ) : (
                        <>
                          <span className={`text-base sm:text-lg font-bold leading-none ${isCurrent ? 'text-[#2B2D42]' : 'text-white'}`}>
                            {lvl.id}
                          </span>
                          <div className="flex items-center gap-0.5 mt-1">
                            {[1, 2, 3].map((starNum) => (
                              <Star
                                key={starNum}
                                className={`w-2 h-2 ${
                                  starsCount >= starNum
                                    ? isCurrent
                                      ? 'fill-[#2B2D42] text-[#2B2D42]'
                                      : 'fill-amber-400 text-amber-400'
                                    : isCurrent
                                    ? 'fill-black/15 text-black/15'
                                    : 'fill-white/10 text-white/10'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Start Level Button */}
              <button
                onClick={() => {
                  initGame();
                  if (!isAudioPlaying) onToggleAudio();
                }}
                className="btn-tactile-lg w-full max-w-xs py-3.5 bg-[#34D399] text-[#151828] font-display font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer tracking-wide uppercase text-base"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>{lang === 'ru' ? `Уровень ${uiState.levelId}` : `Level ${uiState.levelId}`}</span>
              </button>
            </div>
          ) : (
            /* ENDLESS MODE */
            <div className="flex flex-col items-center w-full max-w-sm">
              <button
                onClick={() => {
                  initGame();
                  if (!isAudioPlaying) onToggleAudio();
                }}
                className="btn-tactile-lg w-full max-w-xs py-3.5 px-6 bg-[#34D399] text-[#151828] font-display font-bold rounded-2xl flex items-center justify-center gap-2.5 cursor-pointer tracking-wider uppercase text-lg whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-current shrink-0" />
                <span>{lang === 'ru' ? 'ИГРАТЬ' : 'PLAY'}</span>
              </button>
            </div>
          )}

          {/* Quick Arcade Bar: Daily Bonuses, Shop, Top */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 w-full max-w-xs">
            <button
              onClick={onOpenDaily}
              className="btn-tactile py-2.5 px-2 rounded-2xl bg-[#FF7E6B] text-[#151828] font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer relative"
            >
              <Gift className="w-4 h-4" />
              <span>{lang === 'ru' ? 'Бонусы' : 'Bonuses'}</span>
              {unclaimedRewardsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFBE2E] border-2 border-[#151828] text-[#151828] text-[10px] font-black flex items-center justify-center">
                  {unclaimedRewardsCount}
                </span>
              )}
            </button>
            <button
              onClick={onOpenShop}
              className="btn-tactile py-2.5 px-2 rounded-2xl bg-[#FFBE2E] text-[#151828] font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'ru' ? 'Скины' : 'Shop'}</span>
            </button>
            <button
              onClick={onOpenLeaderboard}
              className="btn-tactile py-2.5 px-2 rounded-2xl bg-[#38BDF8] text-[#151828] font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              <span>{lang === 'ru' ? 'Топ' : 'Top'}</span>
            </button>
          </div>

          {/* Quick Controls Hint */}
          <div className="mt-4 flex items-center gap-2 text-[10px] sm:text-xs text-[#9E8FB2] bg-[#1E2030]/80 px-3.5 py-1.5 rounded-full border border-white/10">
            <span>{t.startControlsHint}</span>
            <span>•</span>
            <span>{t.wrapScreenHint}</span>
          </div>
        </div>
      )}

      {/* LEVEL CLEARED / VICTORY OVERLAY */}
      {uiState.isLevelCleared && (
        <div className="absolute inset-0 bg-[#0f111a]/92  flex flex-col items-center justify-center text-center p-5 text-[#F5F5F0] z-30 animate-fade-in">
          <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mb-3 border border-amber-400/50 shadow-[0_0_25px_rgba(245,158,11,0.3)]">
            <Trophy className="w-9 h-9 text-amber-300 animate-pulse" />
          </div>

          <h3 className="font-serif italic text-2xl sm:text-3xl font-bold mb-1 text-[#FDE047]">
            {t.levelCompleteTitle || t.levelClearedTitle}
          </h3>
          <p className="text-[#9E8FB2] text-xs mb-3 font-medium">
            {lang === 'ru' ? `Уровень ${uiState.levelId}: ${getLevelDef(uiState.levelId).nameRu}` : `Level ${uiState.levelId}: ${getLevelDef(uiState.levelId).nameEn}`}
          </p>

          {/* Animated Stars */}
          <div className="flex items-center justify-center gap-3 mb-4">
            {[1, 2, 3].map((starNum) => {
              const earned = starNum <= uiState.starsEarned;
              return (
                <div
                  key={starNum}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border transition-all duration-500 ${
                    earned
                      ? 'bg-amber-400/25 border-amber-400 text-amber-300 shadow-[0_0_18px_rgba(245,158,11,0.5)] scale-110'
                      : 'bg-white/5 border-white/10 text-white/20 scale-90'
                  }`}
                >
                  ⭐
                </div>
              );
            })}
          </div>

          <div className="bg-[#1c1e2e]/95 rounded-2xl p-4 w-72 mb-5 text-left text-xs space-y-2 border border-white/10 shadow-lg">
            <div className="flex justify-between items-center">
              <span className="text-[#9E8FB2]">{lang === 'ru' ? 'Собрано нот' : 'Notes collected'}:</span>
              <span className="font-bold text-[#FFCAD4] flex items-center gap-1">
                <span>{uiState.notes} / {uiState.totalLevelNotes}</span>
                <span></span>
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#9E8FB2]">{t.finalScoreLabel || (lang === 'ru' ? 'Итоговый счёт' : 'Final Score')}:</span>
              <span className="font-bold text-[#FDE047]">{uiState.score}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 w-64">
            {/* NEXT LEVEL BUTTON */}
            {uiState.levelId < 12 ? (
              <button
                onClick={() => {
                  const nextId = uiState.levelId + 1;
                  onSelectLevelId(nextId);
                  selectedLevelIdRef.current = nextId;
                  setTimeout(() => {
                    initGame();
                  }, 50);
                }}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 active:scale-95 text-white font-bold rounded-xl shadow-lg transition transform flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                <span>{t.nextLevelBtn}</span>
                <Play className="w-4 h-4 fill-current" />
              </button>
            ) : null}

            {/* REPLAY LEVEL */}
            <button
              onClick={() => {
                initGame();
              }}
              className="w-full py-2.5 bg-[#25283b] hover:bg-[#323650] active:scale-95 border border-white/15 text-[#FFCAD4] font-bold rounded-xl shadow transition transform flex items-center justify-center gap-2 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.replayLevelBtn}</span>
            </button>

            {/* LEVEL SELECT */}
            <button
              onClick={onOpenLevelSelect}
              className="w-full py-2.5 bg-[#171926] hover:bg-[#222538] active:scale-95 text-slate-300 font-semibold rounded-xl border border-white/10 transition text-xs flex items-center justify-center gap-2"
            >
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.levelSelectBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* LEVEL FAILED OVERLAY */}
      {uiState.isLevelFailed && (
        <div className="absolute inset-0 bg-[#0f111a]/92  flex flex-col items-center justify-center text-center p-5 text-[#F5F5F0] z-30 animate-fade-in">
          <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center mb-3 border border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
            <span className="text-3xl"></span>
          </div>

          <h3 className="font-serif italic text-2xl font-bold mb-1 text-rose-300">
            {t.levelFailedTitle}
          </h3>
          <p className="text-[#8D99AE] text-xs max-w-xs mb-4">
            {uiState.levelFailReason === 'spikes'
              ? (lang === 'ru' ? 'Вы наткнулись на шипы кактуса!' : 'You hit the cactus spikes!')
              : (lang === 'ru' ? 'Вы упали вниз! В режиме уровней облако не спасает.' : 'You fell down! Rescue cloud is disabled in Level Mode.')}
          </p>

          <div className="bg-[#1c1e2e]/95 rounded-2xl p-4 w-72 mb-5 text-left text-xs space-y-2 border border-white/10 shadow-lg">
            <div className="flex justify-between items-center">
              <span className="text-[#9E8FB2]">{lang === 'ru' ? 'Высота' : 'Height'}:</span>
              <span className="font-bold text-[#FDE047]">
                {Math.min(uiState.height, uiState.targetLevelHeight)} / {uiState.targetLevelHeight}{t.meters}
              </span>
            </div>
            {/* Mini visual progress bar in fail card */}
            <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-amber-400 rounded-full"
                style={{
                  width: `${Math.min(100, Math.round((Math.min(uiState.height, uiState.targetLevelHeight) / Math.max(1, uiState.targetLevelHeight)) * 100))}%`,
                }}
              />
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-[#9E8FB2]">{lang === 'ru' ? 'Собрано нот' : 'Notes collected'}:</span>
              <span className="font-bold text-[#FFCAD4] flex items-center gap-1">
                <span>{uiState.notes} / {uiState.totalLevelNotes}</span>
                <span></span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 w-64">
            <button
              onClick={() => {
                initGame();
              }}
              className="w-full py-3 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 active:scale-95 text-white font-bold rounded-xl shadow-lg transition transform flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.tryAgainBtn}</span>
            </button>

            <button
              onClick={onOpenLevelSelect}
              className="w-full py-2.5 bg-[#25283b] hover:bg-[#323650] active:scale-95 text-slate-200 font-semibold rounded-xl border border-white/15 transition text-xs flex items-center justify-center gap-2"
            >
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.levelSelectBtn}</span>
            </button>

            <button
              onClick={() => {
                gameStateRef.current.isPlaying = false;
                setUiState((prev) => ({
                  ...prev,
                  hasStarted: false,
                  isGameOver: false,
                  isLevelCleared: false,
                  isLevelFailed: false,
                }));
              }}
              className="w-full py-2 bg-transparent hover:bg-white/5 active:scale-95 text-slate-400 font-medium rounded-xl transition text-xs flex items-center justify-center gap-2"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t.mainMenuBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* ENDLESS MODE GAME OVER / RESTART OVERLAY */}
      {uiState.isGameOver && uiState.hasStarted && !uiState.isLevelMode && (
        <div className="absolute inset-0 bg-[#0E1120]/85 flex flex-col items-center justify-center text-center p-5 pb-16 text-[#FFFDF5] z-30">
          <div className="panel-tactile animate-modal-pop rounded-3xl p-5 w-full max-w-xs flex flex-col items-center">
            <div className="w-14 h-14 bg-[#FFBE2E] border-3 border-[#151828] shadow-[0_4px_0_#151828] rounded-2xl flex items-center justify-center mb-3 text-[#151828]">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold mb-1 text-[#FFFDF5]">{t.gameOverTitle}</h3>
            <p className="text-[#94A3B8] text-xs font-bold mb-4">
              {t.reachedHeight} <span className="text-[#FFBE2E] font-black text-sm">{uiState.height} {t.meters}</span>
            </p>

            <div className="card-tactile rounded-2xl p-3.5 w-full mb-3 text-left text-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8] font-bold">{t.finalScoreLabel}:</span>
                <span className="font-display font-bold text-sm text-[#FFFDF5]">{uiState.score}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8] font-bold">{t.notesCollectedLabel}:</span>
                <span className="font-display font-bold text-sm text-[#FFBE2E] flex items-center gap-1">
                  +{uiState.notes} <LofiNoteIcon className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* NEXT SKIN PROGRESS MOTIVATOR */}
            {(() => {
              const nextSkin = getNextLockedSkin(unlockedCharacters);
              if (!nextSkin) return null;
              const remaining = Math.max(0, nextSkin.price - notesCollected);
              const pct = Math.min(100, Math.round((notesCollected / Math.max(1, nextSkin.price)) * 100));
              const skinName = t.skins[nextSkin.id]?.name || nextSkin.id;
              return (
                <button
                  onClick={onOpenShop}
                  className="card-tactile rounded-2xl p-2.5 w-full mb-4 flex items-center gap-2.5 text-left cursor-pointer hover:brightness-105 transition"
                >
                  <div
                    className="w-11 h-11 rounded-xl border-2 border-[#151828] flex items-center justify-center shrink-0 overflow-hidden"
                    style={{ backgroundColor: `${nextSkin.color}28` }}
                  >
                    <CharacterAvatar characterId={nextSkin.id} size={42} animated />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-black text-[#FFFDF5] truncate">
                      {remaining === 0
                        ? lang === 'ru'
                          ? `Хватает на «${skinName}»!`
                          : `Unlock «${skinName}» now!`
                        : lang === 'ru'
                        ? `До «${skinName}»: ещё ${remaining} нот`
                        : `${remaining} notes to «${skinName}»`}
                    </div>
                    <div className="w-full h-2 bg-[#121524] rounded-full mt-1.5 overflow-hidden border border-[#151828]">
                      <div
                        className={`h-full rounded-full transition-all ${remaining === 0 ? 'bg-[#34D399]' : 'bg-[#FFBE2E]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })()}

            <div className="flex flex-col gap-2.5 w-full">
              {/* REWARDED AD SECOND CHANCE REVIVE */}
              <button
                onClick={() => {
                  vkSdk.showRewardedAd({
                    onRewarded: () => {
                      const state = gameStateRef.current;
                      state.isPlaying = true;
                      state.fallSavesRemaining = 2;
                      if (canvasRef.current) {
                        const height = viewportRef.current.height;
                        const safePlatform = state.platforms.find(
                          (p) => p.y > state.cameraY + height - 350 && p.opacity > 0
                        ) || state.platforms[state.platforms.length - 1];
                        if (safePlatform) {
                          state.player.x = safePlatform.x + safePlatform.width / 2 - state.player.width / 2;
                          state.player.y = safePlatform.y - 90;
                          state.player.vy = -12;
                        }
                      }
                      setUiState((prev) => ({
                        ...prev,
                        isGameOver: false,
                        fallSavesLeft: 2,
                      }));
                    },
                  });
                }}
                className="btn-tactile-lg w-full py-3 bg-[#FF7E6B] text-[#151828] font-black rounded-2xl flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide text-xs"
              >
                <Video className="w-4 h-4" />
                <span>{t.reviveBtn}</span>
              </button>

              {/* RESTART WITH INTERSTITIAL AD */}
              <button
                onClick={() => {
                  vkSdk.showFullscreenAd({
                    onClose: () => {
                      initGame();
                    },
                  });
                }}
                className="btn-tactile-lg w-full py-3 bg-[#34D399] text-[#151828] font-black rounded-2xl flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide text-xs"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t.jumpAgainBtn}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    vkSdk.shareRecord(uiState.score, uiState.height);
                  }}
                  className="btn-tactile py-2.5 bg-[#38BDF8] text-[#151828] font-black rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ru' ? 'В ВК' : 'Share'}</span>
                </button>
                <button
                  onClick={onOpenShop}
                  className="btn-tactile py-2.5 bg-[#FFBE2E] text-[#151828] font-black rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{lang === 'ru' ? 'Скины' : 'Shop'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
