export type GameMode = 'game' | 'gdd';
export type PlayMode = 'endless' | 'levels';

export interface LevelDef {
  id: number;
  nameRu: string;
  nameEn: string;
  targetHeight: number;
  totalNotes: number;
  starThresholds: [number, number, number]; // [min notes for 1 star, 2 stars, 3 stars]
  biomeIndex: number; // 0..3
  platformTypes: PlatformType[];
  hazardFrequency: number;
  hasMovingPlatforms: boolean;
  descRu: string;
  descEn: string;
  tipRu: string;
  tipEn: string;
  descriptionRu?: string;
  descriptionEn?: string;
}

export interface LevelRecord {
  levelId?: number;
  unlocked?: boolean;
  stars: number; // 0..3
  bestScore: number;
  bestNotes: number;
  completed?: boolean;
}

export type CharacterId =
  | 'cat'
  | 'fox'
  | 'panda'
  | 'owl'
  | 'spirit'
  | 'chibi'
  | 'bunny'
  | 'penguin'
  | 'raccoon'
  | 'shiba'
  | 'dragon'
  | 'capybara';

export interface CharacterDef {
  id: CharacterId;
  name: string;
  description: string;
  price: number;
  unlocked: boolean;
  avatarIcon: string;
  color: string;
  accessory: string;
  jumpSoundPitch: number;
}

export type PlatformType =
  | 'normal_vinyl'
  | 'normal_book'
  | 'bouncy_pillow'
  | 'cloud_tea'
  | 'moving_plant'
  | 'spikes_cactus'
  | 'crumbling_wood'
  | 'rhythm_ghost';

export type ItemType =
  | 'note'
  | 'note_silver'
  | 'note_gold'
  | 'badge'
  | 'coffee'
  | 'magnet'
  | 'shield'
  | 'rocket'
  | 'hourglass';

export interface PlatformDef {
  type: PlatformType;
  name: string;
  description: string;
  bounciness: number;
  isTemporary?: boolean;
  isMoving?: boolean;
}

export interface Platform {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: PlatformType;
  vx: number;
  touched: boolean;
  opacity: number;
  item?: ItemType;
  itemCollected?: boolean;
  bookColor?: string;
  pillowColor?: string;
  crumbleTimer?: number; // for crumbling_wood (starts counting down on contact)
  respawnTimer?: number; // for cloud_tea / crumbling_wood regenerating clouds
  maxRespawnTimer?: number;
  spikeSide?: 'left' | 'right' | 'both'; // for spikes_cactus
  bounceOffset?: number; // spring dip on landing
}

export interface Collectible {
  id: string;
  x: number;
  y: number;
  type: ItemType;
  collected: boolean;
  floatOffset: number;
}

export interface Hazard {
  id: string;
  x: number;
  y: number;
  type: 'glitch' | 'rain' | 'storm_cloud';
  width: number;
  height: number;
  speed: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
  type: 'dust' | 'sparkle' | 'note' | 'rain' | 'pillow_fluff' | 'steam' | 'rocket_flame' | 'electric' | 'shard' | 'coffee_smoke';
}

export interface ComboPopup {
  id: string;
  x: number;
  y: number;
  text: string;
  subtext?: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface SkyPhase {
  minHeight: number;
  maxHeight: number;
  name: string;
  description: string;
  bgGradient: [string, string, string];
  fogColor: string;
  starDensity: number;
  rainDensity: number;
}

export interface PlayerStats {
  score: number;
  highScore: number;
  maxHeight: number;
  notesCollected: number;
  comboCount: number;
  perfectJumps: number;
  currenTrack: string;
  selectedCharacter: CharacterId;
  unlockedCharacters: CharacterId[];
  selectedPlatformTheme: string;
}

export interface SoundSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  vinylCrackle: boolean;
  kalimbaMelody: boolean;
  bpm: number;
}

export interface VkUserProfile {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  avatarUrl?: string;
}

export interface DailyBonusState {
  lastClaimDate: string; // YYYY-MM-DD
  streak: number; // 0..7
}

export type QuestType = 'height' | 'notes' | 'runs' | 'combo';

export interface DailyQuestItem {
  id: string;
  type: QuestType;
  target: number;
  progress: number;
  reward: number;
  claimed: boolean;
}

export interface DailyQuestsState {
  date: string; // YYYY-MM-DD
  quests: DailyQuestItem[];
}

export interface VkSocialRewardsState {
  addedToFavorites: boolean;
  recommended: boolean;
  lastInviteDate?: string;
  lastShareDate?: string;
}
