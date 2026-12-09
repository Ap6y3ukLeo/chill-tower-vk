import React from 'react';
import { CharacterId, CharacterDef } from '../types';
import { ShoppingBag, Music, X, Video, Lock, Check } from 'lucide-react';
import { vkSdk } from '../utils/vkSdk';
import { useLanguage } from '../utils/useLanguage';
import { CharacterAvatar } from './CharacterAvatar';
import { LofiNoteIcon } from './LofiIcons';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  notesCount: number;
  selectedCharacter: CharacterId;
  unlockedCharacters: CharacterId[];
  onSelectCharacter: (id: CharacterId) => void;
  onUnlockCharacter: (id: CharacterId, price: number) => void;
  onEarnBonusNotes?: (amount: number) => void;
  musicVol: number;
  onChangeMusicVol: (v: number) => void;
  sfxVol: number;
  onChangeSfxVol: (v: number) => void;
}

const BASE_CHARACTERS: Array<Omit<CharacterDef, 'name' | 'description' | 'accessory'>> = [
  { id: 'cat', price: 0, unlocked: true, avatarIcon: '', color: '#F472B6', jumpSoundPitch: 1.0 },
  { id: 'fox', price: 80, unlocked: false, avatarIcon: '', color: '#FB923C', jumpSoundPitch: 1.2 },
  { id: 'panda', price: 180, unlocked: false, avatarIcon: '', color: '#38BDF8', jumpSoundPitch: 0.9 },
  { id: 'owl', price: 320, unlocked: false, avatarIcon: '', color: '#34D399', jumpSoundPitch: 1.4 },
  { id: 'spirit', price: 500, unlocked: false, avatarIcon: '', color: '#7DD3FC', jumpSoundPitch: 1.25 },
  { id: 'chibi', price: 750, unlocked: false, avatarIcon: '', color: '#C084FC', jumpSoundPitch: 1.5 },
  { id: 'bunny', price: 1100, unlocked: false, avatarIcon: '', color: '#FFBE2E', jumpSoundPitch: 1.75 },
  { id: 'penguin', price: 1550, unlocked: false, avatarIcon: '', color: '#38BDF8', jumpSoundPitch: 1.3 },
  { id: 'raccoon', price: 2100, unlocked: false, avatarIcon: '', color: '#94A3B8', jumpSoundPitch: 1.1 },
  { id: 'shiba', price: 2800, unlocked: false, avatarIcon: '', color: '#F59E0B', jumpSoundPitch: 1.35 },
  { id: 'dragon', price: 3800, unlocked: false, avatarIcon: '', color: '#818CF8', jumpSoundPitch: 1.6 },
  { id: 'capybara', price: 5000, unlocked: false, avatarIcon: '', color: '#D97706', jumpSoundPitch: 0.8 },
];

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  onClose,
  notesCount,
  selectedCharacter,
  unlockedCharacters,
  onSelectCharacter,
  onUnlockCharacter,
  onEarnBonusNotes,
  musicVol,
  onChangeMusicVol,
  sfxVol,
  onChangeSfxVol,
}) => {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  const isRu = lang === 'ru';

  const handleWatchAdBonus = () => {
    vkSdk.showRewardedAd({
      onRewarded: () => {
        if (onEarnBonusNotes) {
          onEarnBonusNotes(150);
        }
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-5">
      <div className="panel-tactile animate-modal-pop rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col text-[#FFFDF5] overflow-hidden">
        {/* Header (never wraps close button on mobile) */}
        <div className="p-3.5 sm:p-5 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FFBE2E] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828] shrink-0">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-2xl font-bold text-[#FFFDF5] tracking-tight truncate">
                {isRu ? 'Магазин скинов' : 'Skin Shop'}
              </h2>
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#FFBE2E]">
                <LofiNoteIcon className="w-4 h-4 shrink-0" />
                <span className="text-sm font-black">{notesCount}</span>
                <span className="text-[#94A3B8] font-bold">
                  ({unlockedCharacters.length}/{BASE_CHARACTERS.length})
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-tactile w-10 h-10 rounded-2xl bg-[#2E3554] text-[#FFFDF5] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Character Skins Grid */}
        <div className="p-3.5 sm:p-5 overflow-y-auto space-y-4 flex-1 bg-[#242942]">
          {/* Rewarded Video Free Notes Banner */}
          <button
            onClick={handleWatchAdBonus}
            className="btn-tactile w-full py-2.5 px-4 rounded-2xl bg-[#FF7E6B] text-[#151828] font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide"
          >
            <Video className="w-4 h-4 shrink-0" />
            <span>{isRu ? 'Бесплатно за видео: +150' : 'Free for video: +150'}</span>
            <LofiNoteIcon className="w-4 h-4 shrink-0" />
          </button>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {BASE_CHARACTERS.map((baseChar) => {
              const isUnlocked = unlockedCharacters.includes(baseChar.id);
              const isSelected = selectedCharacter === baseChar.id;
              const canAfford = notesCount >= baseChar.price;
              const skinInfo = t.skins[baseChar.id] || {
                name: baseChar.id,
                desc: '',
                accessory: '',
              };

              return (
                <div
                  key={baseChar.id}
                  className={`rounded-2xl p-3 flex flex-col justify-between transition border-3 relative ${
                    isSelected
                      ? 'bg-[#1D3535] border-[#34D399] shadow-[0_4px_0_#0D8A5F]'
                      : isUnlocked
                      ? 'bg-[#1C2036] border-[#151828] shadow-[0_4px_0_#151828]'
                      : 'bg-[#191D30] border-[#121524] shadow-[0_4px_0_#121524]'
                  }`}
                >
                  {/* Green check badge when selected */}
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#34D399] border-2 border-[#151828] shadow-[0_2px_0_#151828] flex items-center justify-center text-[#151828]">
                      <Check className="w-4 h-4 stroke-[3.5]" />
                    </div>
                  )}

                  {/* Animated Character Preview */}
                  <div className="flex flex-col items-center text-center mb-2.5">
                    <div
                      className="w-16 h-16 rounded-2xl border-2 border-[#151828] flex items-center justify-center mb-2 overflow-hidden"
                      style={{ backgroundColor: `${baseChar.color}28` }}
                    >
                      <CharacterAvatar
                        characterId={baseChar.id}
                        size={60}
                        animated={isSelected || isUnlocked || canAfford}
                      />
                    </div>
                    <div className="font-display font-bold text-xs sm:text-sm text-[#FFFDF5] leading-tight min-h-[2.2rem] flex items-center justify-center">
                      {skinInfo.name}
                    </div>
                  </div>

                  {/* State Action Button */}
                  <div>
                    {isSelected ? (
                      <div className="w-full py-2 rounded-xl bg-[#34D399] border-2 border-[#151828] text-[#151828] text-xs font-black flex items-center justify-center gap-1 uppercase">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>{isRu ? 'Выбрано' : 'Selected'}</span>
                      </div>
                    ) : isUnlocked ? (
                      <button
                        onClick={() => onSelectCharacter(baseChar.id)}
                        className="btn-tactile w-full py-2 rounded-xl bg-[#38BDF8] text-[#151828] font-black text-xs cursor-pointer uppercase"
                      >
                        {isRu ? 'Выбрать' : 'Select'}
                      </button>
                    ) : canAfford ? (
                      <button
                        onClick={() => onUnlockCharacter(baseChar.id, baseChar.price)}
                        className="btn-tactile w-full py-2 rounded-xl bg-[#FFBE2E] text-[#151828] font-black text-xs cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>{baseChar.price}</span>
                        <LofiNoteIcon className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full py-2 rounded-xl bg-[#2A304C] border-2 border-[#151828] text-[#7D89A8] font-bold text-xs cursor-not-allowed flex items-center justify-center gap-1"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{baseChar.price}</span>
                        <LofiNoteIcon className="w-3.5 h-3.5 opacity-60" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Tactile Audio Controls */}
          <div className="card-tactile p-4 rounded-2xl space-y-3">
            <h3 className="text-xs font-black text-[#94A3B8] uppercase tracking-wider flex items-center gap-2">
              <Music className="w-4 h-4 text-[#FFBE2E]" />
              <span>{t.audioSettingsHeading}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold">
              <div>
                <div className="flex justify-between mb-1.5 text-[#CBD5E1]">
                  <span>{t.musicVolume}</span>
                  <span className="text-[#FFBE2E]">{Math.round(musicVol * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={musicVol}
                  onChange={(e) => onChangeMusicVol(parseFloat(e.target.value))}
                  className="w-full accent-[#FFBE2E] cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1.5 text-[#CBD5E1]">
                  <span>{t.sfxVolume}</span>
                  <span className="text-[#FF7E6B]">{Math.round(sfxVol * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={sfxVol}
                  onChange={(e) => onChangeSfxVol(parseFloat(e.target.value))}
                  className="w-full accent-[#FF7E6B] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
