import React, { useState, useEffect, useCallback } from 'react';
import {
  CharacterId,
  PlayMode,
  LevelRecord,
  DailyBonusState,
  DailyQuestsState,
  VkSocialRewardsState,
  VkUserProfile,
} from './types';
import { GameCanvas } from './components/GameCanvas';
import { ShopModal } from './components/ShopModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { LevelSelectModal } from './components/LevelSelectModal';
import { PauseMenuModal } from './components/PauseMenuModal';
import { DailyQuestsModal } from './components/DailyQuestsModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { DevAdminModal, DevActionPayload, DevActionType } from './components/DevAdminModal';
import { audioEngine } from './audio/lofiAudio';
import { vkSdk } from './utils/vkSdk';
import {
  DAILY_BONUS_REWARDS,
  HEIGHT_MILESTONES,
  LEVEL_STAR_REWARDS,
  canClaimDailyBonus,
  countUnclaimedRewards,
  createDailyQuestsForToday,
  ensureTodayQuests,
  getNextDailyStreak,
  getTodayKey,
} from './utils/dailySystem';

const IS_DEV = import.meta.env.DEV;

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isLevelSelectOpen, setIsLevelSelectOpen] = useState(false);
  const [isDailyOpen, setIsDailyOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isDevOpen, setIsDevOpen] = useState(false);
  const [tutorialCompleted, setTutorialCompleted] = useState(false);
  const [seenHints, setSeenHints] = useState<string[]>([]);
  const [godMode, setGodMode] = useState(false);
  const [devAction, setDevAction] = useState<DevActionPayload | null>(null);

  // VK User Profile
  const [vkProfile, setVkProfile] = useState<VkUserProfile | null>(vkSdk.userProfile);

  // Play Mode State ('endless' | 'levels')
  const [playMode, setPlayMode] = useState<PlayMode>('endless');
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [levelProgress, setLevelProgress] = useState<Record<number, LevelRecord>>({
    1: { levelId: 1, unlocked: true, stars: 0, bestScore: 0, bestNotes: 0 },
  });

  // Player & Game Data
  const [notesCount, setNotesCount] = useState(10);
  const [highScore, setHighScore] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId>('cat');
  const [unlockedCharacters, setUnlockedCharacters] = useState<CharacterId[]>(['cat']);

  // Retention: Daily Bonus, Mini-Quests & VK Social Rewards
  const [dailyBonus, setDailyBonus] = useState<DailyBonusState>({
    lastClaimDate: '',
    streak: 0,
  });
  const [dailyQuests, setDailyQuests] = useState<DailyQuestsState>(() =>
    createDailyQuestsForToday()
  );
  const [vkSocialRewards, setVkSocialRewards] = useState<VkSocialRewardsState>({
    addedToFavorites: false,
    recommended: false,
  });
  const [claimedMilestones, setClaimedMilestones] = useState<number[]>([]);

  // Run Stats for Pause Menu
  const [currentRunStats, setCurrentRunStats] = useState({ height: 0, notes: 0, score: 0 });
  const [restartTrigger, setRestartTrigger] = useState(0);
  const [returnToStartTrigger, setReturnToStartTrigger] = useState(0);

  // Audio State (Separate Music and Sound Effects volume)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicVol, setMusicVol] = useState(0.7);
  const [sfxVol, setSfxVol] = useState(0.8);

  // --- VK BRIDGE INIT & CLOUD DATA LOAD ---
  useEffect(() => {
    let isMounted = true;
    const unsubProfile = vkSdk.subscribeProfile((p) => {
      if (isMounted) setVkProfile(p);
    });

    const initVk = async () => {
      await vkSdk.init();
      const data = await vkSdk.loadData();
      if (data && isMounted) {
        if (typeof data.notesCount === 'number') setNotesCount(data.notesCount);
        if (typeof data.highScore === 'number') setHighScore(data.highScore);
        if (Array.isArray(data.unlockedCharacters) && data.unlockedCharacters.length > 0) {
          setUnlockedCharacters(data.unlockedCharacters as CharacterId[]);
        }
        if (data.selectedCharacter) setSelectedCharacter(data.selectedCharacter as CharacterId);
        if (data.selectedMode === 'endless' || data.selectedMode === 'levels') {
          setPlayMode(data.selectedMode);
        }
        if (data.levelProgress && typeof data.levelProgress === 'object') {
          setLevelProgress({
            1: { levelId: 1, unlocked: true, stars: 0, bestScore: 0, bestNotes: 0 },
            ...data.levelProgress,
          });
        }
        if (data.dailyBonus && typeof data.dailyBonus === 'object') {
          setDailyBonus(data.dailyBonus);
        }
        if (data.dailyQuests) {
          setDailyQuests(ensureTodayQuests(data.dailyQuests));
        }
        if (data.vkSocialRewards && typeof data.vkSocialRewards === 'object') {
          setVkSocialRewards(data.vkSocialRewards);
        }
        if (Array.isArray(data.claimedMilestones)) {
          setClaimedMilestones(data.claimedMilestones);
        }
        if (typeof data.tutorialCompleted === 'boolean') {
          setTutorialCompleted(data.tutorialCompleted);
        }
        if (Array.isArray(data.seenHints)) {
          setSeenHints(data.seenHints);
        }
      }
    };

    initVk();

    // Reliable audio pause/resume on tab hide, blur, focus and VKWebAppViewHide/Restore
    const handleVisibilityChange = () => {
      if (document.hidden) {
        audioEngine.pause();
      } else {
        audioEngine.resume();
      }
    };
    const handleBlur = () => {
      audioEngine.pause();
    };
    const handleFocus = () => {
      if (!document.hidden) {
        audioEngine.resume();
      }
    };

    const handleDevKey = (e: KeyboardEvent) => {
      if (!IS_DEV) return;
      if (e.key === 'F9' || e.code === 'Backquote') {
        e.preventDefault();
        setIsDevOpen((prev) => !prev);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('keydown', handleDevKey);

    return () => {
      isMounted = false;
      unsubProfile();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('keydown', handleDevKey);
    };
  }, []);

  // Save progress to VK Cloud Storage / LocalStorage on changes (Debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      vkSdk.saveData({
        notesCount,
        highScore,
        unlockedCharacters,
        selectedCharacter,
        selectedMode: playMode,
        levelProgress,
        dailyBonus,
        dailyQuests,
        vkSocialRewards,
        claimedMilestones,
        tutorialCompleted,
        seenHints,
      });
    }, 1200);

    return () => clearTimeout(timer);
  }, [
    notesCount,
    highScore,
    unlockedCharacters,
    selectedCharacter,
    playMode,
    levelProgress,
    dailyBonus,
    dailyQuests,
    vkSocialRewards,
    claimedMilestones,
    tutorialCompleted,
    seenHints,
  ]);

  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      audioEngine.stopMusic();
      setIsAudioPlaying(false);
    } else {
      await audioEngine.startMusic();
      setIsAudioPlaying(true);
    }
  };

  const handleCollectNotes = useCallback((amount: number) => {
    if (amount <= 0) return;
    setNotesCount((prev) => prev + amount);
    setDailyQuests((prev) => {
      const current = ensureTodayQuests(prev);
      return {
        ...current,
        quests: current.quests.map((q) =>
          q.type === 'notes' ? { ...q, progress: q.progress + amount } : q
        ),
      };
    });
  }, []);

  const handleUpdateScore = useCallback((score: number, height: number) => {
    setHighScore((prev) => (score > prev ? score : prev));
    if (height > 0) {
      setDailyQuests((prev) => {
        const current = ensureTodayQuests(prev);
        let changed = false;
        const nextQuests = current.quests.map((q) => {
          if (q.type === 'height' && height > q.progress) {
            changed = true;
            return { ...q, progress: Math.floor(height) };
          }
          return q;
        });
        return changed ? { ...current, quests: nextQuests } : current;
      });
    }
  }, []);

  const handleRunCompleted = useCallback(() => {
    setDailyQuests((prev) => {
      const current = ensureTodayQuests(prev);
      return {
        ...current,
        quests: current.quests.map((q) =>
          q.type === 'runs' ? { ...q, progress: q.progress + 1 } : q
        ),
      };
    });
  }, []);

  const handleUnlockCharacter = (id: CharacterId, price: number) => {
    if (notesCount >= price && !unlockedCharacters.includes(id)) {
      setNotesCount((prev) => prev - price);
      setUnlockedCharacters((prev) => [...prev, id]);
      setSelectedCharacter(id);
    }
  };

  const handleClaimDailyBonus = (multiplier: 1 | 2) => {
    if (!canClaimDailyBonus(dailyBonus)) return;
    const nextStreak = getNextDailyStreak(dailyBonus);
    const baseReward = DAILY_BONUS_REWARDS[(nextStreak - 1) % DAILY_BONUS_REWARDS.length];
    setNotesCount((prev) => prev + baseReward * multiplier);
    setDailyBonus({
      lastClaimDate: getTodayKey(),
      streak: nextStreak,
    });
  };

  const handleClaimQuest = (questId: string) => {
    setDailyQuests((prev) => {
      const current = ensureTodayQuests(prev);
      const target = current.quests.find((q) => q.id === questId);
      if (!target || target.claimed || target.progress < target.target) return current;
      setNotesCount((n) => n + target.reward);
      return {
        ...current,
        quests: current.quests.map((q) => (q.id === questId ? { ...q, claimed: true } : q)),
      };
    });
  };

  const handleClaimMilestone = (heightTarget: number) => {
    const m = HEIGHT_MILESTONES.find((item) => item.height === heightTarget);
    if (!m || highScore < m.height || claimedMilestones.includes(heightTarget)) return;
    setClaimedMilestones((prev) => [...prev, heightTarget]);
    setNotesCount((prev) => prev + m.reward);
  };

  const handleSocialReward = (
    type: 'favorites' | 'invite' | 'share' | 'recommend',
    amount: number
  ) => {
    const today = getTodayKey();
    setNotesCount((prev) => prev + amount);
    setVkSocialRewards((prev) => {
      if (type === 'favorites') return { ...prev, addedToFavorites: true };
      if (type === 'recommend') return { ...prev, recommended: true };
      if (type === 'invite') return { ...prev, lastInviteDate: today };
      return { ...prev, lastShareDate: today };
    });
  };

  const handleChangeMusicVol = (v: number) => {
    setMusicVol(v);
    audioEngine.setMusicVolume(v);
  };

  const handleChangeSfxVol = (v: number) => {
    setSfxVol(v);
    audioEngine.setSfxVolume(v);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Error attempting to enable fullscreen:', err);
      });
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch((err) => console.warn(err));
    }
  };

  const handleOpenMenu = (stats?: { height: number; notes: number; score: number }) => {
    if (stats) {
      setCurrentRunStats(stats);
    }
    setIsMenuOpen(true);
  };

  const handleRestart = () => {
    setIsMenuOpen(false);
    setRestartTrigger((prev) => prev + 1);
  };

  const handleHome = () => {
    setIsMenuOpen(false);
    setReturnToStartTrigger((prev) => prev + 1);
  };

  const handleSelectMode = (mode: PlayMode) => {
    setPlayMode(mode);
    if (mode === 'levels') {
      setIsLevelSelectOpen(true);
    }
  };

  const handleSelectLevel = (levelId: number) => {
    setSelectedLevelId(levelId);
    setPlayMode('levels');
  };

  const handleLevelComplete = (levelId: number, stars: number, score: number, notes: number) => {
    setLevelProgress((prev) => {
      const existing = prev[levelId] || {
        levelId,
        unlocked: true,
        stars: 0,
        bestScore: 0,
        bestNotes: 0,
      };

      // Award one-time bonus notes for each newly earned star on this level
      const prevStars = existing.stars || 0;
      if (stars > prevStars) {
        let starBonus = 0;
        for (let s = prevStars; s < Math.min(stars, LEVEL_STAR_REWARDS.length); s++) {
          starBonus += LEVEL_STAR_REWARDS[s];
        }
        if (starBonus > 0) {
          setNotesCount((n) => n + starBonus);
        }
      }

      const updated: Record<number, LevelRecord> = {
        ...prev,
        [levelId]: {
          levelId,
          unlocked: true,
          stars: Math.max(existing.stars, stars),
          bestScore: Math.max(existing.bestScore, score),
          bestNotes: Math.max(existing.bestNotes, notes),
        },
      };

      const nextLvlId = levelId + 1;
      if (nextLvlId <= 12) {
        const nextExisting = updated[nextLvlId] || {
          levelId: nextLvlId,
          unlocked: false,
          stars: 0,
          bestScore: 0,
          bestNotes: 0,
        };
        updated[nextLvlId] = {
          ...nextExisting,
          unlocked: true,
        };
      }

      return updated;
    });
  };

  const handleCompleteTutorial = useCallback(() => {
    setTutorialCompleted(true);
  }, []);

  const handleMarkHintSeen = useCallback((hintKey: string) => {
    setSeenHints((prev) => (prev.includes(hintKey) ? prev : [...prev, hintKey]));
  }, []);

  const handleReplayTutorial = useCallback(() => {
    setTutorialCompleted(false);
    setSeenHints([]);
    setPlayMode('endless');
    setIsMenuOpen(false);
    setIsHelpOpen(false);
    setRestartTrigger((prev) => prev + 1);
  }, []);

  const handleTriggerDevAction = (type: DevActionType, value?: number) => {
    if (type === 'toggle_godmode') {
      setGodMode((prev) => !prev);
      return;
    }
    setDevAction({ id: Date.now() + Math.random(), type, value });
  };

  const handleUnlockAllSkins = () => {
    const all: CharacterId[] = [
      'cat', 'fox', 'panda', 'owl', 'spirit', 'chibi',
      'bunny', 'penguin', 'raccoon', 'shiba', 'dragon', 'capybara',
    ];
    setUnlockedCharacters(all);
  };

  const handleUnlockAllLevels = () => {
    const next: Record<number, LevelRecord> = {};
    for (let i = 1; i <= 12; i++) {
      next[i] = {
        levelId: i,
        unlocked: true,
        stars: 3,
        bestScore: 5000,
        bestNotes: 30,
        completed: true,
      };
    }
    setLevelProgress(next);
  };

  const unclaimedRewardsCount = countUnclaimedRewards(
    dailyBonus,
    dailyQuests,
    highScore,
    claimedMilestones
  );

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#151624] flex items-center justify-center relative select-none font-sans text-[#F5F5F0]">
      {/* FULLSCREEN RESPONSIVE GAME FRAME */}
      <div className="w-full h-full bg-[#232538] overflow-hidden relative flex flex-col">
        <GameCanvas
          selectedCharacter={selectedCharacter}
          unlockedCharacters={unlockedCharacters}
          notesCollected={notesCount}
          onCollectNotes={handleCollectNotes}
          onUpdateScore={handleUpdateScore}
          onRunCompleted={handleRunCompleted}
          isAudioPlaying={isAudioPlaying}
          onToggleAudio={handleToggleAudio}
          onOpenMenu={handleOpenMenu}
          onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
          onOpenShop={() => setIsShopOpen(true)}
          onOpenDaily={() => setIsDailyOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenDev={() => { if (IS_DEV) setIsDevOpen(true); }}
          godMode={IS_DEV ? godMode : false}
          devAction={devAction}
          tutorialCompleted={tutorialCompleted}
          onCompleteTutorial={handleCompleteTutorial}
          seenHints={seenHints}
          onMarkHintSeen={handleMarkHintSeen}
          unclaimedRewardsCount={unclaimedRewardsCount}
          vkProfile={vkProfile}
          onToggleFullscreen={handleToggleFullscreen}
          playMode={playMode}
          onSelectMode={handleSelectMode}
          selectedLevelId={selectedLevelId}
          onSelectLevelId={handleSelectLevel}
          levelProgress={levelProgress}
          onLevelComplete={handleLevelComplete}
          onOpenLevelSelect={() => setIsLevelSelectOpen(true)}
          isMenuOpen={
            isMenuOpen ||
            isShopOpen ||
            isLeaderboardOpen ||
            isLevelSelectOpen ||
            isDailyOpen ||
            isHelpOpen ||
            isDevOpen
          }
          restartTrigger={restartTrigger}
          returnToStartTrigger={returnToStartTrigger}
        />

        {/* PAUSE MENU MODAL */}
        <PauseMenuModal
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onRestart={handleRestart}
          onHome={handleHome}
          playMode={playMode}
          selectedLevelId={selectedLevelId}
          levelProgress={levelProgress}
          notesCollected={notesCount}
          highScore={highScore}
          currentRunStats={currentRunStats}
          isAudioPlaying={isAudioPlaying}
          onToggleAudio={handleToggleAudio}
          musicVolume={musicVol}
          sfxVolume={sfxVol}
          onMusicVolumeChange={handleChangeMusicVol}
          onSfxVolumeChange={handleChangeSfxVol}
          onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
          onOpenShop={() => setIsShopOpen(true)}
          onOpenLevelSelect={() => setIsLevelSelectOpen(true)}
          onOpenDaily={() => setIsDailyOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenDev={() => setIsDevOpen(true)}
          unclaimedRewardsCount={unclaimedRewardsCount}
          onToggleFullscreen={handleToggleFullscreen}
        />
      </div>

      {/* LEVEL SELECT MODAL */}
      <LevelSelectModal
        isOpen={isLevelSelectOpen}
        onClose={() => setIsLevelSelectOpen(false)}
        selectedLevelId={selectedLevelId}
        levelProgress={levelProgress}
        onSelectLevel={(id) => {
          handleSelectLevel(id);
          setIsLevelSelectOpen(false);
        }}
      />

      {/* SHOP MODAL */}
      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        notesCount={notesCount}
        selectedCharacter={selectedCharacter}
        unlockedCharacters={unlockedCharacters}
        onSelectCharacter={(id) => setSelectedCharacter(id)}
        onUnlockCharacter={handleUnlockCharacter}
        onEarnBonusNotes={(amount) => handleCollectNotes(amount)}
        musicVol={musicVol}
        onChangeMusicVol={handleChangeMusicVol}
        sfxVol={sfxVol}
        onChangeSfxVol={handleChangeSfxVol}
      />

      {/* LEADERBOARD MODAL */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        highScore={highScore}
      />

      {/* DAILY BONUS, MINI-QUESTS & VK SOCIAL MODAL */}
      <DailyQuestsModal
        isOpen={isDailyOpen}
        onClose={() => setIsDailyOpen(false)}
        highScore={highScore}
        dailyBonus={dailyBonus}
        dailyQuests={dailyQuests}
        vkSocialRewards={vkSocialRewards}
        claimedMilestones={claimedMilestones}
        onClaimDailyBonus={handleClaimDailyBonus}
        onClaimQuest={handleClaimQuest}
        onClaimMilestone={handleClaimMilestone}
        onSocialReward={handleSocialReward}
      />
      {/* HOW TO PLAY / MECHANICS VISUAL GUIDE */}
      <HowToPlayModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        onReplayTutorial={handleReplayTutorial}
      />

      {/* DEV / ADMIN CHEAT MODAL (dev mode only) */}
      {IS_DEV && (
        <DevAdminModal
          isOpen={isDevOpen}
          onClose={() => setIsDevOpen(false)}
          notesCount={notesCount}
          godMode={godMode}
          onAddNotes={(amount) => setNotesCount((prev) => prev + amount)}
          onResetNotes={() => setNotesCount(0)}
          onUnlockAllSkins={handleUnlockAllSkins}
          onResetSkins={() => {
            setUnlockedCharacters(['cat']);
            setSelectedCharacter('cat');
          }}
          onSelectSkin={(id) => {
            setUnlockedCharacters((prev) => (prev.includes(id) ? prev : [...prev, id]));
            setSelectedCharacter(id);
          }}
          onUnlockAllLevels={handleUnlockAllLevels}
          onTriggerDevAction={handleTriggerDevAction}
        />
      )}
    </div>
  );
}
