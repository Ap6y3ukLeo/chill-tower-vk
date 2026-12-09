import React from 'react';
import { LevelRecord } from '../types';
import { LEVELS, getTotalStarsPossible } from '../utils/levelsData';
import { useLanguage } from '../utils/useLanguage';
import { X, Star, Lock, Play, Award } from 'lucide-react';

interface LevelSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  levelProgress: Record<number, LevelRecord>;
  onSelectLevel: (levelId: number) => void;
  selectedLevelId: number;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  isOpen,
  onClose,
  levelProgress,
  onSelectLevel,
  selectedLevelId,
}) => {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  // Calculate total stars earned
  const totalStarsEarned = (Object.values(levelProgress) as LevelRecord[]).reduce(
    (acc: number, cur: LevelRecord) => acc + (cur?.stars || 0),
    0
  );
  const maxPossibleStars = getTotalStarsPossible();

  return (
    <div className="absolute inset-0 z-50 bg-[#151624]/90  flex items-center justify-center p-3 sm:p-5 animate-fade-in select-none">
      <div className="w-full max-w-md bg-[#232538] border border-white/10 rounded-3xl flex flex-col shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#1E2030]/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center text-white shadow-md">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif italic font-bold text-base sm:text-lg text-[#FFCAD4]">
                {t.levelsSelectTitle || (lang === 'ru' ? 'Выбор Уровня' : 'Select Level')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Total Stars Counter */}
            <div className="flex items-center gap-1 bg-amber-500/20 border border-amber-400/40 px-2.5 py-1 rounded-full text-amber-300 font-black text-xs shadow-sm">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>
                {totalStarsEarned} / {maxPossibleStars}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#9E8FB2] hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Minimalist 12-Button Grid (4 columns x 3 rows) */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-4 gap-3 sm:gap-3.5">
            {LEVELS.map((lvl) => {
              const record = levelProgress[lvl.id];
              // Level 1 is always unlocked. Others unlocked if record is marked unlocked or previous completed
              const isUnlocked = lvl.id === 1 || record?.unlocked || !!levelProgress[lvl.id - 1]?.completed;
              const starsCount = record?.stars || 0;
              const isCurrent = selectedLevelId === lvl.id;
              const isCompleted = starsCount > 0 || !!record?.completed;

              return (
                <button
                  key={lvl.id}
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (isUnlocked) {
                      onSelectLevel(lvl.id);
                      onClose();
                    }
                  }}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 border cursor-pointer ${
                    !isUnlocked
                      ? 'bg-black/30 border-white/5 opacity-40 cursor-not-allowed text-white/30'
                      : isCurrent
                      ? 'bg-gradient-to-b from-[#FFCAD4] to-[#E29587] text-[#2B2D42] border-[#FFCAD4] shadow-lg shadow-[#FFCAD4]/20 scale-105 font-black'
                      : isCompleted
                      ? 'bg-[#1E2030] hover:bg-[#2B2D42] text-white border-amber-400/50 hover:border-amber-400 shadow-sm'
                      : 'bg-[#1E2030] hover:bg-[#2B2D42] text-white/90 border-white/10 hover:border-[#FFCAD4]/60'
                  }`}
                >
                  {/* Lock Indicator or Number */}
                  {!isUnlocked ? (
                    <Lock className="w-5 h-5 text-white/30" />
                  ) : (
                    <>
                      <span className={`text-lg sm:text-xl font-bold ${isCurrent ? 'text-[#2B2D42]' : 'text-white'}`}>
                        {lvl.id}
                      </span>
                      {/* 3 Minimalist Stars */}
                      <div className="flex items-center gap-0.5 mt-1">
                        {[1, 2, 3].map((starNum) => {
                          const earned = starsCount >= starNum;
                          return (
                            <Star
                              key={starNum}
                              className={`w-2.5 h-2.5 ${
                                earned
                                  ? isCurrent
                                    ? 'fill-[#2B2D42] text-[#2B2D42]'
                                    : 'fill-amber-400 text-amber-400'
                                  : isCurrent
                                  ? 'fill-black/20 text-black/20'
                                  : 'fill-white/10 text-white/15'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Footer Hint */}
        <div className="p-3 bg-[#181926] border-t border-white/10 text-center text-[10px] text-[#8D99AE]">
          <span>⭐ {lang === 'ru' ? 'Соберите 3 звезды на каждом уровне!' : 'Collect 3 stars on every level!'}</span>
        </div>
      </div>
    </div>
  );
};
