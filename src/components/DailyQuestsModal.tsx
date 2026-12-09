import React, { useState } from 'react';
import {
  Gift,
  Check,
  Video,
  X,
  Share2,
  UserPlus,
  Heart,
  ThumbsUp,
  Flame,
} from 'lucide-react';
import { DailyBonusState, DailyQuestsState, VkSocialRewardsState } from '../types';
import {
  DAILY_BONUS_REWARDS,
  HEIGHT_MILESTONES,
  canClaimDailyBonus,
  getNextDailyStreak,
  getTodayKey,
} from '../utils/dailySystem';
import { vkSdk } from '../utils/vkSdk';
import { useLanguage } from '../utils/useLanguage';
import { LofiNoteIcon, StarBadgeIcon, VkBadgeIcon } from './LofiIcons';

interface DailyQuestsModalProps {
  isOpen: boolean;
  onClose: () => void;
  highScore: number;
  dailyBonus: DailyBonusState;
  dailyQuests: DailyQuestsState;
  vkSocialRewards: VkSocialRewardsState;
  claimedMilestones: number[];
  onClaimDailyBonus: (multiplier: 1 | 2) => void;
  onClaimQuest: (questId: string) => void;
  onClaimMilestone: (heightTarget: number) => void;
  onSocialReward: (type: 'favorites' | 'invite' | 'share' | 'recommend', amount: number) => void;
}

export const DailyQuestsModal: React.FC<DailyQuestsModalProps> = ({
  isOpen,
  onClose,
  highScore,
  dailyBonus,
  dailyQuests,
  vkSocialRewards,
  claimedMilestones,
  onClaimDailyBonus,
  onClaimQuest,
  onClaimMilestone,
  onSocialReward,
}) => {
  const { lang } = useLanguage();
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  if (!isOpen) return null;

  const isRu = lang === 'ru';
  const today = getTodayKey();
  const bonusAvailable = canClaimDailyBonus(dailyBonus);
  const nextStreak = getNextDailyStreak(dailyBonus);
  const todayReward = DAILY_BONUS_REWARDS[(nextStreak - 1) % DAILY_BONUS_REWARDS.length];

  const canInviteToday = vkSocialRewards.lastInviteDate !== today;
  const canShareToday = vkSocialRewards.lastShareDate !== today;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleClaimDouble = () => {
    setBusyAction('double');
    vkSdk.showRewardedAd({
      onRewarded: () => {
        onClaimDailyBonus(2);
        showToast(isRu ? `Получено +${todayReward * 2} нот` : `Claimed +${todayReward * 2} notes`);
      },
      onClose: () => setBusyAction(null),
    });
  };

  const handleFavorites = async () => {
    if (vkSocialRewards.addedToFavorites || busyAction) return;
    setBusyAction('favorites');
    const ok = await vkSdk.addToFavorites();
    setBusyAction(null);
    if (ok) {
      onSocialReward('favorites', 200);
      showToast(isRu ? 'Добавлено в избранное: +200 нот' : 'Added to favorites: +200 notes');
    }
  };

  const handleInvite = async () => {
    if (!canInviteToday || busyAction) return;
    setBusyAction('invite');
    const ok = await vkSdk.inviteFriend();
    setBusyAction(null);
    if (ok) {
      onSocialReward('invite', 150);
      showToast(isRu ? 'Приглашение отправлено: +150 нот' : 'Invite sent: +150 notes');
    }
  };

  const handleShare = async () => {
    if (!canShareToday || busyAction) return;
    setBusyAction('share');
    const ok = await vkSdk.shareRecord(highScore, highScore);
    setBusyAction(null);
    if (ok) {
      onSocialReward('share', 100);
      showToast(isRu ? 'Рекорд опубликован: +100 нот' : 'Record shared: +100 notes');
    }
  };

  const handleRecommend = async () => {
    if (vkSocialRewards.recommended || busyAction) return;
    setBusyAction('recommend');
    const ok = await vkSdk.recommendGame();
    setBusyAction(null);
    if (ok) {
      onSocialReward('recommend', 150);
      showToast(isRu ? 'Спасибо за рекомендацию: +150 нот' : 'Thanks for recommending: +150 notes');
    }
  };

  const getQuestTitle = (type: string, target: number) => {
    if (type === 'height') {
      return isRu ? `Высота ${target} м` : `Reach ${target}m`;
    }
    if (type === 'notes') {
      return isRu ? `Собери ${target} нот` : `Collect ${target} notes`;
    }
    return isRu ? `Сыграй ${target} раза` : `Play ${target} runs`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-5">
      <div className="panel-tactile animate-modal-pop rounded-3xl max-w-xl w-full max-h-[88vh] flex flex-col text-[#FFFDF5] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FF7E6B] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828]">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#FFFDF5]">
                {isRu ? 'Бонусы и задания' : 'Bonuses & Quests'}
              </h2>
              <p className="text-xs text-[#94A3B8] font-bold">
                {isRu ? 'Забирай ноты каждый день' : 'Claim bonus notes every day'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-tactile w-10 h-10 rounded-2xl bg-[#2E3554] text-[#FFFDF5] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {toast && (
          <div className="mx-4 mt-3 px-3.5 py-2 rounded-xl bg-[#34D399] border-2 border-[#151828] text-[#151828] text-xs font-black text-center">
            {toast}
          </div>
        )}

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1 bg-[#242942]">
          {/* 1. DAILY LOGIN BONUS */}
          <div className="card-tactile rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#FFBE2E] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#FF7E6B]" />
                <span>{isRu ? 'Ежедневный бонус' : 'Daily Login Bonus'}</span>
              </h3>
              <span className="text-xs text-[#94A3B8] font-extrabold">
                {isRu ? `День ${bonusAvailable ? nextStreak : dailyBonus.streak}/7` : `Day ${bonusAvailable ? nextStreak : dailyBonus.streak}/7`}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {DAILY_BONUS_REWARDS.map((reward, idx) => {
                const dayNum = idx + 1;
                const isClaimed = !bonusAvailable ? dayNum <= dailyBonus.streak : dayNum < nextStreak;
                const isCurrent = bonusAvailable && dayNum === nextStreak;
                return (
                  <div
                    key={dayNum}
                    className={`rounded-xl p-1.5 text-center border-2 flex flex-col items-center justify-center ${
                      isCurrent
                        ? 'bg-[#FFBE2E] border-[#151828] text-[#151828] shadow-[0_3px_0_#151828]'
                        : isClaimed
                        ? 'bg-[#1D3535] border-[#34D399] text-[#34D399]'
                        : 'bg-[#151828] border-[#121524] text-[#7D89A8]'
                    }`}
                  >
                    <span className="text-[9px] font-black">{isRu ? `Д${dayNum}` : `D${dayNum}`}</span>
                    <span className="text-[11px] font-black mt-0.5">{reward}</span>
                    {isClaimed ? (
                      <Check className="w-3 h-3 stroke-[3] mt-0.5" />
                    ) : (
                      <LofiNoteIcon className="w-3.5 h-3.5 mt-0.5" />
                    )}
                  </div>
                );
              })}
            </div>

            {bonusAvailable ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    onClaimDailyBonus(1);
                    showToast(isRu ? `Получено +${todayReward} нот` : `Claimed +${todayReward} notes`);
                  }}
                  className="btn-tactile py-2.5 rounded-xl bg-[#FFBE2E] text-[#151828] font-black text-xs cursor-pointer flex items-center justify-center gap-1.5 uppercase"
                >
                  <span>{isRu ? `Забрать +${todayReward}` : `Claim +${todayReward}`}</span>
                  <LofiNoteIcon className="w-4 h-4" />
                </button>
                <button
                  disabled={busyAction !== null}
                  onClick={handleClaimDouble}
                  className="btn-tactile py-2.5 rounded-xl bg-[#FF7E6B] text-[#151828] font-black text-xs cursor-pointer flex items-center justify-center gap-1.5 uppercase"
                >
                  <Video className="w-4 h-4" />
                  <span>{isRu ? `x2 (+${todayReward * 2})` : `x2 (+${todayReward * 2})`}</span>
                  <LofiNoteIcon className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-center py-2 rounded-xl bg-[#1D3535] border-2 border-[#34D399] text-[#34D399] text-xs font-black">
                {isRu ? 'Сегодняшний бонус получен! Приходите завтра.' : 'Today’s bonus claimed! Come back tomorrow.'}
              </div>
            )}
          </div>

          {/* 2. DAILY MINI-QUESTS */}
          <div className="card-tactile rounded-2xl p-4 space-y-2.5">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#FFFDF5] flex items-center gap-1.5">
              <StarBadgeIcon className="w-4 h-4" />
              <span>{isRu ? 'Мини-задания дня' : 'Daily Mini-Quests'}</span>
            </h3>

            <div className="space-y-2">
              {dailyQuests.quests.map((q) => {
                const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
                const done = q.progress >= q.target;
                return (
                  <div
                    key={q.id}
                    className="p-3 rounded-xl bg-[#242942] border-2 border-[#151828] flex items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-extrabold text-[#FFFDF5] flex items-center justify-between gap-2">
                        <span>{getQuestTitle(q.type, q.target)}</span>
                        <span className="text-[11px] text-[#94A3B8] shrink-0">
                          {Math.min(q.progress, q.target)}/{q.target}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#121524] rounded-full mt-1.5 overflow-hidden border border-[#151828]">
                        <div
                          className={`h-full rounded-full transition-all ${done ? 'bg-[#34D399]' : 'bg-[#FFBE2E]'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {q.claimed ? (
                      <div className="px-2.5 py-1.5 rounded-xl bg-[#1D3535] border-2 border-[#34D399] text-[#34D399] text-[11px] font-black flex items-center gap-1 shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : done ? (
                      <button
                        onClick={() => {
                          onClaimQuest(q.id);
                          showToast(isRu ? `Награда +${q.reward} нот` : `Reward +${q.reward} notes`);
                        }}
                        className="btn-tactile px-3 py-1.5 rounded-xl bg-[#34D399] text-[#151828] font-black text-xs cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <span>+{q.reward}</span>
                        <LofiNoteIcon className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="px-2.5 py-1.5 rounded-xl bg-[#191D30] border border-[#151828] text-[#94A3B8] text-[11px] font-black flex items-center gap-1 shrink-0">
                        <span>+{q.reward}</span>
                        <LofiNoteIcon className="w-3.5 h-3.5 opacity-70" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2.5 HEIGHT MILESTONES (PROGRESSION REWARDS) */}
          <div className="card-tactile rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#34D399] flex items-center gap-1.5">
                <StarBadgeIcon className="w-4 h-4" />
                <span>{isRu ? 'Рекорды высоты' : 'Altitude Milestones'}</span>
              </h3>
              <span className="text-[11px] font-extrabold text-[#94A3B8]">
                {highScore} {isRu ? 'м' : 'm'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {HEIGHT_MILESTONES.map((m) => {
                const claimed = claimedMilestones.includes(m.height);
                const reached = highScore >= m.height;
                return (
                  <div
                    key={m.height}
                    className={`p-2.5 rounded-xl border-2 flex flex-col justify-between gap-2 ${
                      claimed
                        ? 'bg-[#1D3535] border-[#34D399]'
                        : reached
                        ? 'bg-[#2E2A1E] border-[#FFBE2E]'
                        : 'bg-[#242942] border-[#151828]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm text-[#FFFDF5]">
                        {m.height}{isRu ? 'м' : 'm'}
                      </span>
                      <span className="text-xs font-black text-[#FFBE2E] flex items-center gap-0.5">
                        +{m.reward}
                        <LofiNoteIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    {claimed ? (
                      <div className="py-1 rounded-lg bg-[#34D399]/20 text-[#34D399] text-[10px] font-black text-center flex items-center justify-center gap-1">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{isRu ? 'Получено' : 'Claimed'}</span>
                      </div>
                    ) : reached ? (
                      <button
                        onClick={() => {
                          onClaimMilestone(m.height);
                          showToast(isRu ? `Рекорд ${m.height}м: +${m.reward} нот` : `${m.height}m milestone: +${m.reward} notes`);
                        }}
                        className="btn-tactile py-1 rounded-lg bg-[#FFBE2E] text-[#151828] text-[10px] font-black cursor-pointer uppercase"
                      >
                        {isRu ? 'Забрать' : 'Claim'}
                      </button>
                    ) : (
                      <div className="w-full h-1.5 bg-[#121524] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#38BDF8] rounded-full"
                          style={{ width: `${Math.min(100, Math.round((highScore / m.height) * 100))}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. VK SOCIAL / VIRALITY REWARDS */}
          <div className="card-tactile rounded-2xl p-4 space-y-2.5">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#7DD3FC] flex items-center gap-2">
              <VkBadgeIcon className="w-4 h-4" />
              <span>{isRu ? 'Бонусы ВКонтакте' : 'VK Social Bonuses'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                {
                  key: 'favorites',
                  done: vkSocialRewards.addedToFavorites,
                  label: isRu ? 'В избранное' : 'Favorites',
                  reward: 200,
                  icon: <Heart className="w-4 h-4 text-[#FF7E6B]" />,
                  onClick: handleFavorites,
                },
                {
                  key: 'invite',
                  done: !canInviteToday,
                  label: isRu ? 'Пригласить друга' : 'Invite Friend',
                  reward: 150,
                  icon: <UserPlus className="w-4 h-4 text-[#38BDF8]" />,
                  onClick: handleInvite,
                },
                {
                  key: 'share',
                  done: !canShareToday,
                  label: isRu ? 'Поделиться рекордом' : 'Share Record',
                  reward: 100,
                  icon: <Share2 className="w-4 h-4 text-[#C084FC]" />,
                  onClick: handleShare,
                },
                {
                  key: 'recommend',
                  done: vkSocialRewards.recommended,
                  label: isRu ? 'Порекомендовать' : 'Recommend',
                  reward: 150,
                  icon: <ThumbsUp className="w-4 h-4 text-[#34D399]" />,
                  onClick: handleRecommend,
                },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={item.onClick}
                  disabled={item.done || busyAction !== null}
                  className={`p-3 rounded-xl border-2 text-left flex items-center justify-between gap-2 ${
                    item.done
                      ? 'bg-[#1D3535] border-[#34D399] text-[#34D399] cursor-default'
                      : 'btn-tactile bg-[#242942] text-[#FFFDF5] cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {item.icon}
                    <span className="text-xs font-extrabold truncate">{item.label}</span>
                  </div>
                  {item.done ? (
                    <Check className="w-4 h-4 stroke-[3] shrink-0" />
                  ) : (
                    <span className="text-xs font-black text-[#FFBE2E] flex items-center gap-1 shrink-0">
                      +{item.reward}
                      <LofiNoteIcon className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
