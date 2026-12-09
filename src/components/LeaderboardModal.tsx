import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, Flame, Globe, X, Share2, User } from 'lucide-react';
import { vkSdk } from '../utils/vkSdk';
import { useLanguage } from '../utils/useLanguage';
import { MedalIcon } from './LofiIcons';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  highScore: number;
}

type Period = 'all' | 'weekly' | 'daily';

interface Entry {
  rank: number;
  name: string;
  score: number;
  isUser?: boolean;
  avatar?: string;
  avatarUrl?: string;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ isOpen, onClose, highScore }) => {
  const { lang, t } = useLanguage();
  const [period, setPeriod] = useState<Period>('all');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    setIsLoading(true);

    const loadLeaderboard = async () => {
      const data = await vkSdk.getLeaderboardEntries(period, highScore);
      if (isMounted) {
        setEntries(data);
        setIsLoading(false);
      }
    };

    loadLeaderboard();
    return () => {
      isMounted = false;
    };
  }, [isOpen, period, highScore]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-4">
      <div className="panel-tactile animate-modal-pop w-full max-w-md rounded-3xl overflow-hidden flex flex-col max-h-[88vh] text-[#FFFDF5]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFBE2E] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828]">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-[#FFFDF5]">{t.leaderboardTitle}</h2>
              <p className="text-xs text-[#94A3B8] font-bold">{t.leaderboardSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-tactile w-10 h-10 rounded-2xl bg-[#2E3554] text-[#FFFDF5] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Period Tabs */}
        <div className="p-3 bg-[#191D30] flex items-center gap-2 border-b-2 border-[#151828]">
          {(['all', 'weekly', 'daily'] as Period[]).map((p) => {
            const active = period === p;
            return (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`btn-tactile flex-1 py-2 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer ${
                  active ? 'bg-[#FFBE2E] text-[#151828]' : 'bg-[#242942] text-[#94A3B8]'
                }`}
              >
                {p === 'all' ? (
                  <Globe className="w-3.5 h-3.5" />
                ) : p === 'weekly' ? (
                  <Calendar className="w-3.5 h-3.5" />
                ) : (
                  <Flame className="w-3.5 h-3.5" />
                )}
                <span>{p === 'all' ? t.periodAll : p === 'weekly' ? t.periodWeekly : t.periodDaily}</span>
              </button>
            );
          })}
        </div>

        {/* HighScore + Share Bar */}
        <div className="mx-4 mt-4 card-tactile p-3 rounded-2xl flex items-center justify-between text-xs">
          <div className="font-extrabold text-[#FFFDF5]">
            {t.yourRecord} <span className="text-[#FFBE2E] text-sm">{highScore}{t.meters}</span>
          </div>
          <button
            onClick={() => vkSdk.shareRecord(highScore, highScore)}
            className="btn-tactile px-3 py-1.5 rounded-xl bg-[#38BDF8] text-[#151828] font-black text-[11px] flex items-center gap-1 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{lang === 'ru' ? 'Поделиться' : 'Share'}</span>
          </button>
        </div>

        {/* Rankings List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-2 bg-[#242942]">
          {isLoading ? (
            <div className="py-12 text-center text-xs text-[#94A3B8] font-bold">
              {t.loadingLeaderboard}
            </div>
          ) : entries.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#94A3B8]">{t.noEntries}</div>
          ) : (
            entries.map((item) => (
              <div
                key={`${item.name}-${item.rank}`}
                className={`flex items-center justify-between p-2.5 rounded-2xl border-2 ${
                  item.isUser
                    ? 'bg-[#1D3535] border-[#34D399] shadow-[0_3px_0_#0D8A5F]'
                    : 'bg-[#1C2036] border-[#151828] shadow-[0_3px_0_#151828]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 flex items-center justify-center shrink-0">
                    {item.rank === 1 || item.rank === 2 || item.rank === 3 ? (
                      <MedalIcon rank={item.rank} className="w-6 h-6" />
                    ) : (
                      <span className="font-display font-bold text-sm text-[#94A3B8]">#{item.rank}</span>
                    )}
                  </div>

                  <div className="w-9 h-9 rounded-xl bg-[#2A304C] border-2 border-[#151828] flex items-center justify-center overflow-hidden shrink-0">
                    {item.avatarUrl ? (
                      <img src={item.avatarUrl} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-[#94A3B8]" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="font-extrabold text-xs text-[#FFFDF5] truncate flex items-center gap-1.5">
                      <span className="truncate">{item.name}</span>
                      {item.isUser && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#34D399] text-[#151828] text-[9px] font-black uppercase">
                          {t.youBadge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="font-display font-bold text-sm text-[#FFBE2E] shrink-0 ml-2">
                  {item.score}
                  <span className="text-xs text-[#94A3B8] ml-0.5">{t.meters}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
