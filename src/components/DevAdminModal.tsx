import React from 'react';
import { X, Wrench, Shield, Zap, Sparkles, Unlock, RotateCcw, Layers, Flame } from 'lucide-react';
import { CharacterId } from '../types';
import { LofiNoteIcon } from './LofiIcons';
import { ENDLESS_LOCATIONS } from '../utils/worldRenderer';

export type DevActionType =
  | 'teleport_height'
  | 'add_height'
  | 'give_shield'
  | 'give_coffee'
  | 'give_magnet'
  | 'give_rocket'
  | 'give_slowmo'
  | 'add_saves'
  | 'toggle_godmode';

export interface DevActionPayload {
  id: number;
  type: DevActionType;
  value?: number;
}

interface DevAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  notesCount: number;
  godMode: boolean;
  onAddNotes: (amount: number) => void;
  onResetNotes: () => void;
  onUnlockAllSkins: () => void;
  onResetSkins: () => void;
  onSelectSkin: (id: CharacterId) => void;
  onUnlockAllLevels: () => void;
  onTriggerDevAction: (type: DevActionType, value?: number) => void;
}

const ALL_SKINS: Array<{ id: CharacterId; label: string }> = [
  { id: 'cat', label: 'Кот' },
  { id: 'fox', label: 'Лиса' },
  { id: 'panda', label: 'Панда' },
  { id: 'owl', label: 'Сова' },
  { id: 'spirit', label: 'Дух' },
  { id: 'chibi', label: 'Чиби' },
  { id: 'bunny', label: 'Кролик' },
  { id: 'penguin', label: 'Пингвин' },
  { id: 'raccoon', label: 'Енот' },
  { id: 'shiba', label: 'Шиба' },
  { id: 'dragon', label: 'Дракон' },
  { id: 'capybara', label: 'Капибара' },
];

export const DevAdminModal: React.FC<DevAdminModalProps> = ({
  isOpen,
  onClose,
  notesCount,
  godMode,
  onAddNotes,
  onResetNotes,
  onUnlockAllSkins,
  onResetSkins,
  onSelectSkin,
  onUnlockAllLevels,
  onTriggerDevAction,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-4">
      <div className="panel-tactile animate-modal-pop w-full max-w-lg max-h-[90vh] rounded-3xl flex flex-col text-[#FFFDF5] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#C084FC] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828]">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#FFFDF5]">DEV / Админ-панель</h2>
              <p className="text-[11px] text-[#94A3B8] font-bold">Горячая клавиша: F9 или ~</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-tactile w-9 h-9 rounded-xl bg-[#2E3554] text-[#FFFDF5] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 bg-[#242942] text-xs">
          {/* 1. NOTES / CURRENCY */}
          <div className="card-tactile p-3 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black uppercase text-[#FFBE2E] flex items-center gap-1.5">
                <LofiNoteIcon className="w-4 h-4" />
                <span>Валюта (Ноты)</span>
              </span>
              <span className="font-display font-bold text-sm text-[#FFFDF5]">{notesCount}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onAddNotes(1000)}
                className="btn-tactile py-2 rounded-xl bg-[#FFBE2E] text-[#151828] font-black cursor-pointer"
              >
                +1 000
              </button>
              <button
                onClick={() => onAddNotes(10000)}
                className="btn-tactile py-2 rounded-xl bg-[#34D399] text-[#151828] font-black cursor-pointer"
              >
                +10 000
              </button>
              <button
                onClick={onResetNotes}
                className="btn-tactile py-2 rounded-xl bg-[#2E3554] text-[#CBD5E1] font-black cursor-pointer flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>0</span>
              </button>
            </div>
          </div>

          {/* 2. BIOME / STAGE TELEPORT */}
          <div className="card-tactile p-3 rounded-2xl space-y-2">
            <div className="font-black uppercase text-[#38BDF8] flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>Телепорт по этапам (в забеге)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ENDLESS_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => {
                    onTriggerDevAction('teleport_height', loc.startHeight + 10);
                    onClose();
                  }}
                  className="btn-tactile py-2 px-2 rounded-xl text-[#151828] font-black cursor-pointer text-[11px] truncate"
                  style={{ backgroundColor: loc.accent }}
                >
                  {loc.startHeight}м • {loc.nameRu}
                </button>
              ))}
              <button
                onClick={() => {
                  onTriggerDevAction('add_height', 500);
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#2A304C] text-[#FFBE2E] font-black cursor-pointer text-[11px] sm:col-span-2"
              >
                +500 м вверх
              </button>
            </div>
          </div>

          {/* 3. POWER-UPS & GOD MODE */}
          <div className="card-tactile p-3 rounded-2xl space-y-2">
            <div className="font-black uppercase text-[#FF7E6B] flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              <span>Бонусы и Бессмертие</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => onTriggerDevAction('toggle_godmode')}
                className={`btn-tactile py-2 px-2 rounded-xl font-black cursor-pointer flex items-center justify-center gap-1 ${
                  godMode ? 'bg-[#34D399] text-[#151828]' : 'bg-[#2A304C] text-[#CBD5E1]'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>God: {godMode ? 'ON' : 'OFF'}</span>
              </button>
              <button
                onClick={() => {
                  onTriggerDevAction('give_shield');
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#38BDF8] text-[#151828] font-black cursor-pointer"
              >
                Выдать Щит
              </button>
              <button
                onClick={() => {
                  onTriggerDevAction('give_coffee');
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#FB923C] text-[#151828] font-black cursor-pointer flex items-center justify-center gap-1"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Эспрессо</span>
              </button>
              <button
                onClick={() => {
                  onTriggerDevAction('give_rocket');
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#FF7E6B] text-[#151828] font-black cursor-pointer"
              >
                Ракета
              </button>
              <button
                onClick={() => {
                  onTriggerDevAction('give_magnet');
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#C084FC] text-[#151828] font-black cursor-pointer"
              >
                Магнит
              </button>
              <button
                onClick={() => {
                  onTriggerDevAction('add_saves', 5);
                  onClose();
                }}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#2A304C] text-[#7DD3FC] font-black cursor-pointer"
              >
                +5 Облачков
              </button>
            </div>
          </div>

          {/* 4. SKINS & LEVELS */}
          <div className="card-tactile p-3 rounded-2xl space-y-2.5">
            <div className="font-black uppercase text-[#34D399] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Скины и Уровни</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={onUnlockAllSkins}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#34D399] text-[#151828] font-black cursor-pointer flex items-center justify-center gap-1"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Все скины</span>
              </button>
              <button
                onClick={onUnlockAllLevels}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#FFBE2E] text-[#151828] font-black cursor-pointer"
              >
                Все 12 ур.
              </button>
              <button
                onClick={onResetSkins}
                className="btn-tactile py-2 px-2 rounded-xl bg-[#2E3554] text-[#CBD5E1] font-extrabold cursor-pointer"
              >
                Сброс скинов
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {ALL_SKINS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    onSelectSkin(s.id);
                    onClose();
                  }}
                  className="btn-tactile py-1.5 px-1 rounded-xl bg-[#242942] hover:bg-[#313859] text-[#FFFDF5] text-[11px] font-bold cursor-pointer truncate"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
