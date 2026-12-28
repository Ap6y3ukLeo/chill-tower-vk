import React, { useState } from 'react';
import {
  Play,
  RefreshCw,
  Home,
  Trophy,
  ShoppingBag,
  Layers,
  Volume2,
  VolumeX,
  Maximize2,
  Globe,
  Sliders,
  Gift,
  Wrench,
  HelpCircle,
} from 'lucide-react';
import { PlayMode, LevelRecord } from '../types';
import { useLanguage } from '../utils/useLanguage';
import { getLevelDef } from '../utils/levelsData';
import { LofiNoteIcon, StarBadgeIcon } from './LofiIcons';

interface PauseMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
  onHome: () => void;
  playMode: PlayMode;
  selectedLevelId: number;
  levelProgress: Record<number, LevelRecord>;
  notesCollected: number;
  highScore: number;
  currentRunStats: { height: number; notes: number; score: number };
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  musicVolume: number;
  sfxVolume: number;
  onMusicVolumeChange: (vol: number) => void;
  onSfxVolumeChange: (vol: number) => void;
  onOpenLeaderboard: () => void;
  onOpenShop: () => void;
  onOpenLevelSelect: () => void;
  onOpenDaily: () => void;
  onOpenHelp: () => void;
  onOpenDev: () => void;
  unclaimedRewardsCount: number;
  onToggleFullscreen: () => void;
}

export const PauseMenuModal: React.FC<PauseMenuModalProps> = ({
  isOpen,
  onClose,
  onRestart,
  onHome,
  playMode,
  selectedLevelId,
  levelProgress,
  notesCollected,
  highScore,
  currentRunStats,
  isAudioPlaying,
  onToggleAudio,
  musicVolume,
  sfxVolume,
  onMusicVolumeChange,
  onSfxVolumeChange,
  onOpenLeaderboard,
  onOpenShop,
  onOpenLevelSelect,
  onOpenDaily,
  onOpenHelp,
  onOpenDev,
  unclaimedRewardsCount,
  onToggleFullscreen,
}) => {
  const { lang, setLanguage, t } = useLanguage();
  const [showSliders, setShowSliders] = useState(false);

  if (!isOpen) return null;

  const isLevel = playMode === 'levels';
  const lvlDef = getLevelDef(selectedLevelId);
  const currentRecord = levelProgress[selectedLevelId];
  const starsEarned = currentRecord?.stars || 0;

  return (
    <div
      id="pause-menu-backdrop"
      className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-4 select-none"
    >
      <div
        id="pause-menu-card"
        className="panel-tactile animate-modal-pop w-full max-w-[360px] rounded-3xl p-4 sm:p-5 relative flex flex-col gap-3 text-[#FFFDF5] max-h-[94vh] overflow-y-auto"
      >
        {/* TOP HEADER */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display font-bold text-2xl tracking-wide text-[#FFFDF5]">
            {t.pauseTitle}
          </h2>

          <div className="mt-1.5 flex items-center gap-1.5 bg-[#1C2036] px-3 py-1 rounded-full border-2 border-[#151828] text-xs font-extrabold">
            {isLevel ? (
              <>
                <span className="text-[#FFBE2E]">
                  {lang === 'ru' ? `Уровень ${selectedLevelId}: ${lvlDef.nameRu}` : `Level ${selectedLevelId}: ${lvlDef.nameEn}`}
                </span>
                <div className="flex items-center gap-0.5 ml-1">
                  {[1, 2, 3].map((s) => (
                    <StarBadgeIcon key={s} filled={s <= starsEarned} className="w-3.5 h-3.5" />
                  ))}
                </div>
              </>
            ) : (
              <span className="text-[#38BDF8]">{t.modeEndless}</span>
            )}
          </div>
        </div>

        {/* LIVE RUN STATS CARD */}
        <div className="card-tactile rounded-2xl p-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-[#94A3B8] font-bold">{t.currentHeightLabel}</span>
              <span className="font-display text-base font-bold text-[#FFBE2E]">
                {currentRunStats.height}{t.meters}
              </span>
            </div>

            <div className="flex flex-col items-center border-x-2 border-[#151828]">
              <span className="text-[10px] text-[#94A3B8] font-bold">{t.notesThisRunLabel}</span>
              <span className="font-display text-base font-bold text-[#FFFDF5] flex items-center gap-1">
                <span>{currentRunStats.notes}</span>
                <LofiNoteIcon className="w-4 h-4" />
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[10px] text-[#94A3B8] font-bold">
                {isLevel ? t.score : t.record}
              </span>
              <span className="font-display text-base font-bold text-[#38BDF8]">
                {isLevel ? currentRunStats.score : `${highScore}${t.meters}`}
              </span>
            </div>
          </div>
        </div>

        {/* PRIMARY TACTILE BUTTONS */}
        <div className="flex flex-col gap-2">
          <button
            id="pause-resume-btn"
            onClick={onClose}
            className="btn-tactile-lg w-full py-3 bg-[#34D399] text-[#151828] font-black text-sm rounded-2xl flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t.resumeGame}</span>
          </button>

          <button
            id="pause-restart-btn"
            onClick={onRestart}
            className="btn-tactile w-full py-2.5 bg-[#FFBE2E] text-[#151828] font-black text-xs rounded-2xl flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t.restartBtn}</span>
          </button>

          <button
            id="pause-daily-btn"
            onClick={() => {
              onClose();
              onOpenDaily();
            }}
            className="btn-tactile w-full py-2.5 bg-[#FF7E6B] text-[#151828] font-black text-xs rounded-2xl flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider relative"
          >
            <Gift className="w-4 h-4" />
            <span>{lang === 'ru' ? 'Бонусы и задания' : 'Bonuses & Quests'}</span>
            {unclaimedRewardsCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#151828] text-[#FFBE2E] text-[10px] font-black">
                {unclaimedRewardsCount}
              </span>
            )}
          </button>
        </div>

        {/* QUICK NAVIGATION BAR */}
        <div className="grid grid-cols-4 gap-2">
          <button
            id="pause-nav-levels"
            onClick={() => {
              onClose();
              onOpenLevelSelect();
            }}
            className="btn-tactile p-2.5 rounded-2xl bg-[#1C2036] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <Layers className="w-5 h-5 text-[#34D399]" />
            <span className="text-[10px] font-extrabold text-[#CBD5E1]">
              {lang === 'ru' ? 'Карта' : 'Levels'}
            </span>
          </button>

          <button
            id="pause-nav-leaderboard"
            onClick={() => {
              onClose();
              onOpenLeaderboard();
            }}
            className="btn-tactile p-2.5 rounded-2xl bg-[#1C2036] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <Trophy className="w-5 h-5 text-[#FFBE2E]" />
            <span className="text-[10px] font-extrabold text-[#CBD5E1]">
              {lang === 'ru' ? 'Топ' : 'Top'}
            </span>
          </button>

          <button
            id="pause-nav-shop"
            onClick={() => {
              onClose();
              onOpenShop();
            }}
            className="btn-tactile p-2.5 rounded-2xl bg-[#1C2036] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#FF7E6B]" />
            <span className="text-[10px] font-extrabold text-[#CBD5E1]">{notesCollected}</span>
          </button>

          <button
            id="pause-nav-home"
            onClick={onHome}
            className="btn-tactile p-2.5 rounded-2xl bg-[#1C2036] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <Home className="w-5 h-5 text-[#38BDF8]" />
            <span className="text-[10px] font-extrabold text-[#CBD5E1]">{t.homeBtn}</span>
          </button>
        </div>

        {/* QUICK SETTINGS & AUDIO BAR */}
        <div className="card-tactile rounded-2xl p-2 flex flex-wrap items-center justify-between gap-1.5">
          <button
            id="pause-audio-toggle"
            onClick={onToggleAudio}
            className={`btn-tactile px-2.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer ${
              isAudioPlaying ? 'bg-[#FF7E6B] text-[#151828]' : 'bg-[#2A304C] text-[#94A3B8]'
            }`}
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="text-[10px]">
              {isAudioPlaying ? (lang === 'ru' ? 'ВКЛ' : 'ON') : (lang === 'ru' ? 'ВЫКЛ' : 'OFF')}
            </span>
          </button>

          <div className="flex items-center gap-1 bg-[#242942] p-1 rounded-xl border-2 border-[#151828]">
            <Globe className="w-3.5 h-3.5 text-[#94A3B8] ml-1" />
            <button
              onClick={() => setLanguage('ru')}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer ${
                lang === 'ru' ? 'bg-[#FFBE2E] text-[#151828]' : 'text-[#94A3B8]'
              }`}
            >
              RU
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer ${
                lang === 'en' ? 'bg-[#FFBE2E] text-[#151828]' : 'text-[#94A3B8]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            id="pause-fullscreen-btn"
            onClick={onToggleFullscreen}
            className="btn-tactile p-2 rounded-xl bg-[#2A304C] text-[#FFFDF5] cursor-pointer"
            title={t.fullscreenPc}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          <button
            id="pause-sliders-toggle"
            onClick={() => setShowSliders((prev) => !prev)}
            className={`btn-tactile p-2 rounded-xl cursor-pointer ${
              showSliders ? 'bg-[#FFBE2E] text-[#151828]' : 'bg-[#2A304C] text-[#94A3B8]'
            }`}
            title={t.volumeSettings}
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          <button
            id="pause-help-btn"
            onClick={() => {
              onClose();
              onOpenHelp();
            }}
            className="btn-tactile p-2 rounded-xl bg-[#38BDF8] text-[#151828] cursor-pointer"
            title={lang === 'ru' ? 'Как играть' : 'How to Play'}
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          {import.meta.env.DEV && (
            <button
              id="pause-dev-btn"
              onClick={() => {
                onClose();
                onOpenDev();
              }}
              className="btn-tactile p-2 rounded-xl bg-[#C084FC] text-[#151828] cursor-pointer"
              title="DEV / Админка (F9)"
            >
              <Wrench className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {showSliders && (
          <div className="card-tactile rounded-2xl p-3 space-y-2.5 text-xs font-bold">
            <div>
              <div className="flex justify-between text-[11px] text-[#CBD5E1] mb-1">
                <span>{t.musicVolume}</span>
                <span className="text-[#FFBE2E]">{Math.round(musicVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={musicVolume}
                onChange={(e) => onMusicVolumeChange(parseFloat(e.target.value))}
                className="w-full accent-[#FFBE2E] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#CBD5E1] mb-1">
                <span>{t.sfxVolume}</span>
                <span className="text-[#FF7E6B]">{Math.round(sfxVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sfxVolume}
                onChange={(e) => onSfxVolumeChange(parseFloat(e.target.value))}
                className="w-full accent-[#FF7E6B] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
