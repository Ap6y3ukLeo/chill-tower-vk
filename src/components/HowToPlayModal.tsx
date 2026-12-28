import React from 'react';
import { X, HelpCircle, Keyboard, Smartphone, RotateCcw, Sparkles, Layers } from 'lucide-react';
import { useLanguage } from '../utils/useLanguage';
import {
  LofiNoteIcon,
  RescueCloudIcon,
  EnergyShieldIcon,
  EspressoBoostIcon,
} from './LofiIcons';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReplayTutorial: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  onReplayTutorial,
}) => {
  const { lang } = useLanguage();

  if (!isOpen) return null;

  const isRu = lang === 'ru';

  const platformItems = [
    {
      color: '#2A304C',
      accent: '#FF7E6B',
      title: isRu ? 'Винил и Книги' : 'Vinyl & Books',
      desc: isRu ? 'Надёжные опоры для спокойного подъёма.' : 'Solid platforms for steady climbing.',
    },
    {
      color: '#F472B6',
      accent: '#FFFDF5',
      title: isRu ? 'Подушка-батут' : 'Bouncy Pillow',
      desc: isRu ? 'Подбрасывает намного выше обычного прыжка.' : 'Launches you much higher upward.',
    },
    {
      color: '#D97706',
      accent: '#34D399',
      title: isRu ? 'Движущееся кашпо' : 'Moving Planter',
      desc: isRu ? 'Плавно ездит из стороны в сторону.' : 'Moves smoothly left and right.',
    },
    {
      color: '#FCE7F3',
      accent: '#F472B6',
      title: isRu ? 'Чайное облако' : 'Tea Cloud',
      desc: isRu ? 'Тает после 1 прыжка, затем восстанавливается.' : 'Vanishes after 1 bounce, then regenerates.',
    },
    {
      color: '#92400E',
      accent: '#CBD5E1',
      title: isRu ? 'Хрупкая доска' : 'Crumbling Plank',
      desc: isRu ? 'Трещит и ломается сразу после касания.' : 'Cracks and breaks right after landing.',
    },
    {
      color: '#EA580C',
      accent: '#16A34A',
      title: isRu ? 'Кактус-шипы' : 'Cactus Spikes',
      desc: isRu ? 'Приземляйся в светлый центр — не задевай шипы!' : 'Land in the center and avoid side thorns!',
    },
    {
      color: '#A855F7',
      accent: '#F3E8FF',
      title: isRu ? 'Ритм-кристалл' : 'Rhythm Crystal',
      desc: isRu ? 'Пульсирует в такт — прыгай, когда он яркий.' : 'Phases with the beat — jump while solid.',
    },
  ];

  const bonusItems = [
    {
      badgeColor: '#38BDF8',
      icon: <EnergyShieldIcon className="w-5 h-5" />,
      title: isRu ? 'Энерго-щит' : 'Energy Shield',
      desc: isRu ? 'Спасает от шипов, грозы и глитчей.' : 'Blocks spikes, storms, and glitches.',
    },
    {
      badgeColor: '#F97316',
      icon: <EspressoBoostIcon className="w-5 h-5" />,
      title: isRu ? 'Эспрессо-буст' : 'Espresso Boost',
      desc: isRu ? 'Мощное ускорение вверх с отдалением камеры.' : 'Fast upward surge with zoomed-out view.',
    },
    {
      badgeColor: '#C084FC',
      icon: <Sparkles className="w-4 h-4 text-[#151828]" />,
      title: isRu ? 'Магнит / Ракета / Часы' : 'Magnet / Rocket / Slow-Mo',
      desc: isRu
        ? 'Притягивают ноты, запускают в полёт или замедляют время.'
        : 'Pulls notes, blasts upward, or slows gravity.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-5">
      <div className="panel-tactile animate-modal-pop rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col text-[#FFFDF5] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#38BDF8] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828] shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#FFFDF5] truncate">
                {isRu ? 'Как играть' : 'How to Play'}
              </h2>
              <p className="text-xs text-[#94A3B8] font-bold">
                {isRu ? 'Управление, платформы, ноты и бонусы' : 'Controls, platforms, notes & bonuses'}
              </p>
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

        {/* Scrollable Guide Content */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 bg-[#242942] text-xs">
          {/* 1. CONTROLS & BASICS */}
          <div className="card-tactile rounded-2xl p-3.5 space-y-2.5">
            <div className="font-black uppercase tracking-wider text-[#34D399] flex items-center gap-2">
              <Keyboard className="w-4 h-4" />
              <span>{isRu ? 'Управление и цель' : 'Controls & Goal'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#242942] border-2 border-[#151828] flex items-start gap-2">
                <Keyboard className="w-4 h-4 text-[#FFBE2E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-black text-[#FFFDF5]">{isRu ? 'На ПК' : 'On PC'}</div>
                  <div className="text-[11px] text-[#CBD5E1] font-bold">
                    {isRu ? 'Клавиши A / D или ← / →' : 'A / D or Left / Right arrows'}
                  </div>
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242942] border-2 border-[#151828] flex items-start gap-2">
                <Smartphone className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <div className="font-black text-[#FFFDF5]">{isRu ? 'На смартфоне' : 'On Mobile'}</div>
                  <div className="text-[11px] text-[#CBD5E1] font-bold">
                    {isRu ? 'Свайп или тап слева / справа' : 'Swipe or tap left / right side'}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-bold text-[#CBD5E1]">
              <span className="inline-flex items-center gap-1.5">
                <LofiNoteIcon className="w-4 h-4" />
                <span>
                  {isRu
                    ? 'Ноты (+1, +5, +15) открывают 12 скинов'
                    : 'Notes (+1, +5, +15) unlock 12 skins'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RescueCloudIcon className="w-4 h-4" />
                <span>
                  {isRu
                    ? '3 облачка спасают при падении (в Бесконечном)'
                    : '3 clouds rescue falls (Endless mode)'}
                </span>
              </span>
            </div>
          </div>

          {/* 2. PLATFORMS */}
          <div className="card-tactile rounded-2xl p-3.5 space-y-2.5">
            <div className="font-black uppercase tracking-wider text-[#FFBE2E] flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>{isRu ? 'Типы платформ' : 'Platform Types'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {platformItems.map((pl) => (
                <div
                  key={pl.title}
                  className="p-2.5 rounded-xl bg-[#242942] border-2 border-[#151828] flex items-center gap-2.5"
                >
                  <div
                    className="w-10 h-5 rounded-md border-2 border-[#151828] shadow-[0_3px_0_#151828] shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: pl.color }}
                  >
                    <div
                      className="w-3.5 h-1.5 rounded-full"
                      style={{ backgroundColor: pl.accent }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-black text-[#FFFDF5] text-xs leading-tight">{pl.title}</div>
                    <div className="text-[11px] text-[#94A3B8] font-bold leading-snug">{pl.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. POWER-UPS */}
          <div className="card-tactile rounded-2xl p-3.5 space-y-2">
            <div className="font-black uppercase tracking-wider text-[#FF7E6B] flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>{isRu ? 'Бонусы и артефакты' : 'Bonuses & Artifacts'}</span>
            </div>
            <div className="space-y-2">
              {bonusItems.map((b) => (
                <div
                  key={b.title}
                  className="p-2.5 rounded-xl bg-[#242942] border-2 border-[#151828] flex items-center gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-xl border-2 border-[#151828] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: b.badgeColor }}
                  >
                    {b.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-black text-[#FFFDF5] text-xs">{b.title}</div>
                    <div className="text-[11px] text-[#94A3B8] font-bold">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. REPLAY INTERACTIVE TUTORIAL */}
          <button
            onClick={() => {
              onClose();
              onReplayTutorial();
            }}
            className="btn-tactile-lg w-full py-3 rounded-2xl bg-[#34D399] text-[#151828] font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide"
          >
            <RotateCcw className="w-4 h-4" />
            <span>
              {isRu ? 'Пройти интерактивное обучение' : 'Play Interactive Tutorial'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
