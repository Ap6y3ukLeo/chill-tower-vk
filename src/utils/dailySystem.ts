import { DailyBonusState, DailyQuestItem, DailyQuestsState } from '../types';

// Balanced 7-day login rewards (x2 with rewarded video)
export const DAILY_BONUS_REWARDS = [40, 60, 90, 130, 180, 250, 400];

// Altitude Milestones (one-time progression rewards)
export interface HeightMilestone {
  height: number;
  reward: number;
}

export const HEIGHT_MILESTONES: HeightMilestone[] = [
  { height: 100, reward: 30 },
  { height: 250, reward: 60 },
  { height: 500, reward: 120 },
  { height: 1000, reward: 250 },
  { height: 1500, reward: 400 },
  { height: 2500, reward: 700 },
];

// Bonus notes awarded when earning new stars on any level
export const LEVEL_STAR_REWARDS = [25, 40, 60]; // 1st, 2nd, 3rd star

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function canClaimDailyBonus(state: DailyBonusState): boolean {
  return state.lastClaimDate !== getTodayKey();
}

export function getNextDailyStreak(state: DailyBonusState): number {
  const today = getTodayKey();
  if (state.lastClaimDate === today) return state.streak;
  if (state.lastClaimDate === getYesterdayKey()) {
    return (state.streak % DAILY_BONUS_REWARDS.length) + 1;
  }
  return 1;
}

export function createDailyQuestsForToday(): DailyQuestsState {
  const today = getTodayKey();
  const quests: DailyQuestItem[] = [
    {
      id: `q_height_${today}`,
      type: 'height',
      target: 120,
      progress: 0,
      reward: 60,
      claimed: false,
    },
    {
      id: `q_notes_${today}`,
      type: 'notes',
      target: 30,
      progress: 0,
      reward: 80,
      claimed: false,
    },
    {
      id: `q_runs_${today}`,
      type: 'runs',
      target: 3,
      progress: 0,
      reward: 70,
      claimed: false,
    },
  ];
  return { date: today, quests };
}

export function ensureTodayQuests(state?: DailyQuestsState): DailyQuestsState {
  const today = getTodayKey();
  if (!state || state.date !== today || !Array.isArray(state.quests) || state.quests.length === 0) {
    return createDailyQuestsForToday();
  }
  return state;
}

export function countUnclaimedRewards(
  dailyBonus: DailyBonusState,
  dailyQuests: DailyQuestsState,
  highScore = 0,
  claimedMilestones: number[] = []
): number {
  let count = 0;
  if (canClaimDailyBonus(dailyBonus)) count += 1;
  for (const q of dailyQuests.quests) {
    if (!q.claimed && q.progress >= q.target) count += 1;
  }
  for (const m of HEIGHT_MILESTONES) {
    if (highScore >= m.height && !claimedMilestones.includes(m.height)) {
      count += 1;
    }
  }
  return count;
}
