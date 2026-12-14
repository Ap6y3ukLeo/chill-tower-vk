import React, { useState, useEffect } from 'react';
import { Trophy, X, Share2, User, Users, UserPlus } from 'lucide-react';
import { vkSdk } from '../utils/vkSdk';
import { useLanguage } from '../utils/useLanguage';
import { MedalIcon, VkBadgeIcon } from './LofiIcons';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  highScore: number;
}

interface Entry {
  rank: number;
  name: string;
  score: number;
  isUser?: boolean;
  avatarUrl?: string;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ isOpen, onClose, highScore }) => {
  const { lang, t } = useLanguage();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [vkNotice, setVkNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    setIsLoading(true);
    setVkNotice(null);

    const loadLeaderboard = async () => {
      const data = await vkSdk.getLeaderboardEntries(highScore);
      if (isMounted) {
        setEntries(data);
        setIsLoading(false);
      }
    };

    loadLeaderboard();
    return () => {
      isMounted = false;
    };
  }, [isOpen, highScore]);

  if (!isOpen) return null;

  const isRu = lang === 'ru';

  const handleOpenVkFriendsLeaderboard = async () => {
    const opened = await vkSdk.openNativeLeaderboard(highScore);
    if (!opened) {
      setVkNotice(
        isRu
          ? 'Рейтинг друзей доступен при запуске игры внутри ВКонтакте.'
          : 'Friends leaderboard is available when playing inside VK.'
      );
      setTimeout(() => setVkNotice(null), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1120]/85 flex items-center justify-center p-3 sm:p-4">
      <div className="panel-tactile animate-modal-pop w-full max-w-md rounded-3xl overflow-hidden flex flex-col max-h-[88vh] text-[#FFFDF5]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-3 border-[#151828] bg-[#1C2036] flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#FFBE2E] border-2 border-[#151828] shadow-[0_3px_0_#151828] flex items-center justify-center text-[#151828] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-xl text-[#FFFDF5] truncate">
                {isRu ? 'Рейтинг игроков' : 'Player Rankings'}
              </h2>
              <p className="text-xs text-[#94A3B8] font-bold">
                {isRu ? 'Только реальные игроки' : 'Real players only'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-tactile w-10 h-10 rounded-2xl bg-[#2E3554] text-[#FFFDF5] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Native VK Friends Leaderboard CTA */}
        <div className="p-4 pb-0 bg-[#242942] space-y-2.5">
          <button
            onClick={handleOpenVkFriendsLeaderboard}
            className="btn-tactile-lg w-full py-3 px-4 rounded-2xl bg-[#38BDF8] text-[#151828] font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide"
          >
            <VkBadgeIcon className="w-5 h-5 shrink-0" />
            <Users className="w-4 h-4 shrink-0" />
            <span>{isRu ? 'Рейтинг друзей ВКонтакте' : 'VK Friends Leaderboard'}</span>
          </button>

          {vkNotice && (
            <div className="px-3 py-2 rounded-xl bg-[#1C2036] border-2 border-[#151828] text-[11px] font-bold text-[#CBD5E1] text-center">
              {vkNotice}
            </div>
          )}

          {/* Personal HighScore + Share/Invite */}
          <div className="card-tactile p-3 rounded-2xl flex items-center justify-between gap-2 text-xs">
            <div className="font-extrabold text-[#FFFDF5]">
              {t.yourRecord}{' '}
              <span className="text-[#FFBE2E] text-sm font-display">
                {highScore}
                {t.meters}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => vkSdk.inviteFriend()}
                className="btn-tactile px-2.5 py-1.5 rounded-xl bg-[#34D399] text-[#151828] font-black text-[11px] flex items-center gap-1 cursor-pointer"
                title={isRu ? 'Пригласить друга' : 'Invite friend'}
              >
                <UserPlus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => vkSdk.shareRecord(highScore, highScore)}
                className="btn-tactile px-2.5 py-1.5 rounded-xl bg-[#FFBE2E] text-[#151828] font-black text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isRu ? 'Поделиться' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Real Players List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-2 bg-[#242942]">
          {isLoading ? (
            <div className="py-10 text-center text-xs text-[#94A3B8] font-bold">
              {t.loadingLeaderboard}
            </div>
          ) : entries.length === 0 ? (
            <div className="card-tactile rounded-2xl p-6 text-center space-y-2">
              <Trophy className="w-8 h-8 text-[#FFBE2E] mx-auto" />
              <div className="font-display font-bold text-sm text-[#FFFDF5]">
                {isRu ? 'Пока нет рекордов' : 'No records yet'}
              </div>
              <p className="text-xs text-[#94A3B8] font-bold leading-relaxed">
                {isRu
                  ? 'Сделай первый забег, чтобы записать свой результат и соревноваться с друзьями ВКонтакте.'
                  : 'Complete your first run to record your score and compete with VK friends.'}
              </p>
            </div>
          ) : (
            entries.map((item) => (
              <div
                key={`${item.name}-${item.rank}`}
                className="flex items-center justify-between p-3 rounded-2xl border-2 bg-[#1D3535] border-[#34D399] shadow-[0_3px_0_#0D8A5F]"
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
