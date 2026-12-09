import bridge, { BannerAdLocation, EAdsFormats } from '@vkontakte/vk-bridge';
import {
  CharacterId,
  DailyBonusState,
  DailyQuestsState,
  LevelRecord,
  PlayMode,
  VkSocialRewardsState,
  VkUserProfile,
} from '../types';
import { Language, translations } from './translations';
import { audioEngine } from '../audio/lofiAudio';

export interface VkSaveData {
  highScore: number;
  notesCount: number;
  selectedCharacter: CharacterId;
  unlockedCharacters: CharacterId[];
  levelProgress?: Record<number, LevelRecord>;
  selectedMode?: PlayMode;
  dailyBonus?: DailyBonusState;
  dailyQuests?: DailyQuestsState;
  vkSocialRewards?: VkSocialRewardsState;
  claimedMilestones?: number[];
}

type LangListener = (lang: Language) => void;
type PauseListener = (isPaused: boolean) => void;
type ProfileListener = (profile: VkUserProfile | null) => void;

const STORAGE_KEY = 'chill_tower_vk_save_v1';
const INTERSTITIAL_COOLDOWN_MS = 45_000;

class VkSDKService {
  public isInitialized = false;
  public isVkEnvironment = false;
  public isBannerShown = false;
  public langCode = 'ru';
  public userProfile: VkUserProfile | null = null;

  private currentLang: Language = 'ru';
  private langListeners = new Set<LangListener>();
  private pauseListeners = new Set<PauseListener>();
  private profileListeners = new Set<ProfileListener>();
  private lastInterstitialTime = 0;
  private isAdInProgress = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const vkLang = params.get('vk_language');
      if (vkLang) {
        this.setLangFromCode(vkLang);
      } else if (typeof navigator !== 'undefined') {
        const browserLang = (navigator.language || 'ru').toLowerCase();
        this.setLangFromCode(browserLang);
      }
    }
  }

  private setLangFromCode(code: string) {
    this.langCode = code;
    const lower = code.toLowerCase();
    const isRu =
      lower.startsWith('ru') ||
      lower.startsWith('be') ||
      lower.startsWith('kk') ||
      lower.startsWith('uk');
    this.currentLang = isRu ? 'ru' : 'en';

    if (typeof document !== 'undefined') {
      document.title = translations[this.currentLang].gameTitle;
    }
    this.notifyLangListeners();
  }

  public subscribeLang(fn: LangListener): () => void {
    this.langListeners.add(fn);
    fn(this.currentLang);
    return () => this.langListeners.delete(fn);
  }

  private notifyLangListeners() {
    this.langListeners.forEach((fn) => {
      try {
        fn(this.currentLang);
      } catch (e) {
        console.error('Lang listener error:', e);
      }
    });
  }

  public subscribePause(fn: PauseListener): () => void {
    this.pauseListeners.add(fn);
    return () => this.pauseListeners.delete(fn);
  }

  private notifyPauseListeners(isPaused: boolean) {
    this.pauseListeners.forEach((fn) => {
      try {
        fn(isPaused);
      } catch (e) {
        console.error('Pause listener error:', e);
      }
    });
  }

  public subscribeProfile(fn: ProfileListener): () => void {
    this.profileListeners.add(fn);
    fn(this.userProfile);
    return () => this.profileListeners.delete(fn);
  }

  private notifyProfileListeners() {
    this.profileListeners.forEach((fn) => {
      try {
        fn(this.userProfile);
      } catch (e) {
        console.error('Profile listener error:', e);
      }
    });
  }

  public async init(): Promise<void> {
    if (this.isInitialized) return;

    try {
      this.isVkEnvironment = bridge.isEmbedded() || bridge.isWebView();

      bridge.subscribe((event) => {
        if (event.detail.type === 'VKWebAppViewHide') {
          audioEngine.pause();
          this.notifyPauseListeners(true);
        } else if (event.detail.type === 'VKWebAppViewRestore') {
          if (!this.isAdInProgress) {
            audioEngine.resume();
            this.notifyPauseListeners(false);
          }
        }
      });

      await bridge.send('VKWebAppInit');
      this.isVkEnvironment = true;

      // Load VK User Profile
      try {
        const user = await bridge.send('VKWebAppGetUserInfo');
        if (user && user.id) {
          this.userProfile = {
            id: user.id,
            firstName: user.first_name || '',
            lastName: user.last_name || '',
            fullName: `${user.first_name || ''} ${user.last_name || ''}`.trim() || this.getPlayerName(),
            avatarUrl: user.photo_100 || user.photo_200,
          };
          this.notifyProfileListeners();
        }
      } catch (e) {
        console.warn('VKWebAppGetUserInfo skipped:', e);
      }

      // Preload native ads (Interstitial & Reward)
      this.checkAdsAvailability();

      // Show bottom banner ad (non-blocking)
      this.showBannerAd();
    } catch (err) {
      console.info('Running outside VK Mini Apps (standalone mode):', err);
      this.isVkEnvironment = false;
    } finally {
      this.isInitialized = true;
    }
  }

  private async checkAdsAvailability(): Promise<void> {
    if (!this.isVkEnvironment) return;
    try {
      await bridge.send('VKWebAppCheckNativeAds', { ad_format: EAdsFormats.REWARD });
    } catch {
      // ignore
    }
    try {
      await bridge.send('VKWebAppCheckNativeAds', { ad_format: EAdsFormats.INTERSTITIAL });
    } catch {
      // ignore
    }
  }

  public async showBannerAd(): Promise<void> {
    if (!this.isVkEnvironment) return;
    try {
      const res = await bridge.send('VKWebAppShowBannerAd', {
        banner_location: BannerAdLocation.BOTTOM,
      });
      if (res && res.result) {
        this.isBannerShown = true;
      }
    } catch (e) {
      console.warn('VKWebAppShowBannerAd unavailable:', e);
    }
  }

  public async hideBannerAd(): Promise<void> {
    if (!this.isVkEnvironment || !this.isBannerShown) return;
    try {
      await bridge.send('VKWebAppHideBannerAd');
      this.isBannerShown = false;
    } catch {
      // ignore
    }
  }

  public getLang(): Language {
    return this.currentLang;
  }

  public setLanguageManually(lang: Language): void {
    this.currentLang = lang;
    this.langCode = lang;
    if (typeof document !== 'undefined') {
      document.title = translations[this.currentLang].gameTitle;
    }
    this.notifyLangListeners();
  }

  public getPlayerName(): string {
    if (this.userProfile?.fullName) return this.userProfile.fullName;
    return this.currentLang === 'ru' ? 'Игрок ВК' : 'VK Player';
  }

  public getPlayerAvatar(): string | undefined {
    return this.userProfile?.avatarUrl;
  }

  // Cloud Save (VK Storage + LocalStorage fallback)
  public async loadData(): Promise<Partial<VkSaveData> | null> {
    let cloudData: Partial<VkSaveData> | null = null;

    if (this.isVkEnvironment) {
      try {
        const res = await bridge.send('VKWebAppStorageGet', { keys: [STORAGE_KEY] });
        const item = res?.keys?.find((k) => k.key === STORAGE_KEY);
        if (item?.value) {
          cloudData = JSON.parse(item.value) as Partial<VkSaveData>;
        }
      } catch (e) {
        console.warn('VK Storage load failed, falling back to localStorage:', e);
      }
    }

    let localData: Partial<VkSaveData> | null = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localData = JSON.parse(raw) as Partial<VkSaveData>;
    } catch {
      // ignore
    }

    if (cloudData && localData) {
      // Pick the richer save (higher score or more unlocked skins)
      const cloudScore = (cloudData.highScore || 0) + (cloudData.notesCount || 0);
      const localScore = (localData.highScore || 0) + (localData.notesCount || 0);
      return cloudScore >= localScore ? cloudData : localData;
    }
    return cloudData || localData;
  }

  public async saveData(data: VkSaveData): Promise<void> {
    const serialized = JSON.stringify(data);

    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }

    if (this.isVkEnvironment) {
      try {
        // VK Storage max value size is 4096 chars
        if (serialized.length <= 4090) {
          await bridge.send('VKWebAppStorageSet', {
            key: STORAGE_KEY,
            value: serialized,
          });
        }
      } catch (e) {
        console.warn('VK Storage save error:', e);
      }
    }
  }

  // Interstitial Ad with cooldown and guaranteed single onClose + audio pause
  public async showFullscreenAd(callbacks?: {
    onOpen?: () => void;
    onClose?: (wasShown: boolean) => void;
    onError?: (error: unknown) => void;
  }): Promise<void> {
    const now = Date.now();
    if (this.isAdInProgress || now - this.lastInterstitialTime < INTERSTITIAL_COOLDOWN_MS) {
      callbacks?.onClose?.(false);
      return;
    }

    this.isAdInProgress = true;
    this.notifyPauseListeners(true);
    audioEngine.pause();
    callbacks?.onOpen?.();

    let wasShown = false;
    try {
      if (this.isVkEnvironment) {
        const res = await bridge.send('VKWebAppShowNativeAds', {
          ad_format: EAdsFormats.INTERSTITIAL,
        });
        wasShown = Boolean(res?.result);
        if (wasShown) {
          this.lastInterstitialTime = Date.now();
        }
      } else {
        // Standalone test simulation
        await new Promise((r) => setTimeout(r, 350));
        wasShown = true;
        this.lastInterstitialTime = Date.now();
      }
    } catch (err) {
      console.warn('VK Interstitial Ad error:', err);
      callbacks?.onError?.(err);
    } finally {
      this.isAdInProgress = false;
      audioEngine.resume();
      this.notifyPauseListeners(false);
      callbacks?.onClose?.(wasShown);
    }
  }

  // Rewarded Video Ad with guaranteed audio pause/resume
  public async showRewardedAd(callbacks: {
    onOpen?: () => void;
    onRewarded: () => void;
    onClose?: () => void;
    onError?: (error: unknown) => void;
  }): Promise<void> {
    if (this.isAdInProgress) return;

    this.isAdInProgress = true;
    this.notifyPauseListeners(true);
    audioEngine.pause();
    callbacks.onOpen?.();

    try {
      if (this.isVkEnvironment) {
        const res = await bridge.send('VKWebAppShowNativeAds', {
          ad_format: EAdsFormats.REWARD,
        });
        if (res?.result) {
          callbacks.onRewarded();
        }
      } else {
        // Standalone test simulation
        await new Promise((r) => setTimeout(r, 450));
        callbacks.onRewarded();
      }
    } catch (err) {
      console.warn('VK Rewarded Ad error:', err);
      callbacks.onError?.(err);
    } finally {
      this.isAdInProgress = false;
      audioEngine.resume();
      this.notifyPauseListeners(false);
      callbacks.onClose?.();
    }
  }

  // --- VK VIRALITY FEATURES ---

  public async shareRecord(score: number, height: number): Promise<boolean> {
    const message =
      this.currentLang === 'ru'
        ? ` Мой новый рекорд в Chill Tower: ${height} м (${score} очков)! Попробуй забраться выше под Lo-Fi биты `
        : ` My new Chill Tower record: ${height}m (${score} pts)! Can you climb higher to Lo-Fi beats? `;

    if (!this.isVkEnvironment) {
      console.info('[Standalone] VKWebAppShowWallPostBox:', message);
      return true;
    }

    try {
      const res = await bridge.send('VKWebAppShowWallPostBox', { message });
      return Boolean(res?.post_id);
    } catch (e) {
      console.warn('VKWallPostBox cancelled or failed:', e);
      return false;
    }
  }

  public async inviteFriend(): Promise<boolean> {
    if (!this.isVkEnvironment) {
      console.info('[Standalone] VKWebAppShowInviteBox simulated');
      return true;
    }
    try {
      const res = await bridge.send('VKWebAppShowInviteBox', {});
      return Boolean(res?.success);
    } catch (e) {
      console.warn('VKInviteBox cancelled or failed:', e);
      return false;
    }
  }

  public async addToFavorites(): Promise<boolean> {
    if (!this.isVkEnvironment) {
      console.info('[Standalone] VKWebAppAddToFavorites simulated');
      return true;
    }
    try {
      const res = await bridge.send('VKWebAppAddToFavorites');
      return Boolean(res?.result);
    } catch (e) {
      console.warn('VKAddToFavorites cancelled or failed:', e);
      return false;
    }
  }

  public async recommendGame(): Promise<boolean> {
    if (!this.isVkEnvironment) {
      console.info('[Standalone] VKWebAppRecommend simulated');
      return true;
    }
    try {
      const res = await bridge.send('VKWebAppRecommend');
      return Boolean(res?.result);
    } catch (e) {
      console.warn('VKRecommend cancelled or failed:', e);
      return false;
    }
  }

  public async openNativeLeaderboard(userResult: number): Promise<boolean> {
    if (!this.isVkEnvironment) return false;
    try {
      await bridge.send('VKWebAppShowLeaderBoardBox', {
        user_result: Math.max(0, Math.floor(userResult)),
      });
      return true;
    } catch (e) {
      console.warn('VKWebAppShowLeaderBoardBox unavailable:', e);
      return false;
    }
  }

  // Leaderboard entries (shows real VK player name + photo alongside community rivals)
  public async getLeaderboardEntries(
    period: 'all' | 'weekly' | 'daily',
    userScore: number
  ): Promise<
    Array<{
      rank: number;
      name: string;
      score: number;
      isUser?: boolean;
      avatar?: string;
      avatarUrl?: string;
    }>
  > {
    interface MockEntry {
      name: string;
      score: number;
      avatar: string;
      avatarUrl?: string;
      isUser?: boolean;
    }

    const allTimeMocks: MockEntry[] = [
      { name: 'MochiCat_LoFi', score: 14850, avatar: '' },
      { name: 'ChillVibes99', score: 12400, avatar: '' },
      { name: 'ZenPanda', score: 9800, avatar: '' },
      { name: 'FoxTail_Hero', score: 8550, avatar: '' },
      { name: 'EarlGreyGhost', score: 7200, avatar: '' },
      { name: 'LoFi_Chibi', score: 6100, avatar: '' },
      { name: 'NightOwl_Beats', score: 4950, avatar: '' },
    ];

    const weeklyMocks: MockEntry[] = [
      { name: 'LoFi_Chibi', score: 8900, avatar: '' },
      { name: 'ZenPanda', score: 7650, avatar: '' },
      { name: 'FoxTail_Hero', score: 6800, avatar: '' },
      { name: 'MochiCat_LoFi', score: 5400, avatar: '' },
      { name: 'EarlGreyGhost', score: 4100, avatar: '' },
      { name: 'ChillVibes99', score: 3200, avatar: '' },
    ];

    const dailyMocks: MockEntry[] = [
      { name: 'FoxTail_Hero', score: 4200, avatar: '' },
      { name: 'EarlGreyGhost', score: 3850, avatar: '' },
      { name: 'MochiCat_LoFi', score: 2900, avatar: '' },
      { name: 'NightOwl_Beats', score: 2100, avatar: '' },
      { name: 'LoFi_Chibi', score: 1800, avatar: '' },
    ];

    const chosen =
      period === 'all' ? allTimeMocks : period === 'weekly' ? weeklyMocks : dailyMocks;

    const userEntry: MockEntry = {
      name: this.getPlayerName(),
      score: userScore,
      avatar: '⭐',
      avatarUrl: this.getPlayerAvatar(),
      isUser: true,
    };

    const combined = [...chosen, userEntry].sort((a, b) => b.score - a.score);

    return combined.slice(0, 10).map((item, idx) => ({
      rank: idx + 1,
      name: item.name,
      score: item.score,
      avatar: item.avatar,
      avatarUrl: item.avatarUrl,
      isUser: item.isUser,
    }));
  }
}

export const vkSdk = new VkSDKService();
