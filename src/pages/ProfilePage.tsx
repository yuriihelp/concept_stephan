import { useAppState } from '@/context/AppStateContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AtlantMascot } from '@/components/atlant/AtlantMascot';
import { computeLevel, titleForLevel } from '@/utils/xp';
import { ACHIEVEMENTS } from '@/data/achievements';
import { requestNotificationPermission } from '@/utils/notifications';

export const ProfilePage = () => {
  const { state, dispatch } = useAppState();
  const { profile, habits, goals, notes, reminders } = state;
  const level = computeLevel(profile.xp);

  const toggleNotifications = async () => {
    if (profile.notificationsEnabled) {
      dispatch({ type: 'SET_NOTIFICATIONS_ENABLED', payload: false });
      return;
    }
    const granted = await requestNotificationPermission();
    dispatch({ type: 'SET_NOTIFICATIONS_ENABLED', payload: granted });
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Профиль" subtitle={titleForLevel(level.level)} />

      <div className="flex flex-col items-center gap-3 text-center">
        <AtlantMascot level={level.level} size={140} />
        <p className="font-display text-xl font-bold text-night-50">{profile.name}</p>
        <div className="w-full max-w-xs">
          <ProgressBar ratio={level.progress} />
          <p className="mt-1 text-[11px] text-night-400">Уровень {level.level} · {level.xpIntoLevel}/{level.xpForNext} XP</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <Card>
          <p className="text-2xl">🛡️</p>
          <p className="font-display font-bold text-night-50">{profile.streakFreezeCount}</p>
          <p className="text-[10px] text-night-400">заморозки</p>
        </Card>
        <Card>
          <p className="text-2xl">🏆</p>
          <p className="font-display font-bold text-night-50">{profile.unlockedAchievementIds.length}/{ACHIEVEMENTS.length}</p>
          <p className="text-[10px] text-night-400">достижения</p>
        </Card>
        <Card>
          <p className="text-2xl">🎯</p>
          <p className="font-display font-bold text-night-50">{goals.filter((g) => g.sprints.every((s) => s.status === 'completed') && g.sprints.length > 0).length}</p>
          <p className="text-[10px] text-night-400">целей покорено</p>
        </Card>
      </div>

      <Card className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-night-50">Мотивационные уведомления</p>
          <p className="text-xs text-night-400">Совет и поддержка раз в день, как в Duolingo</p>
        </div>
        <button
          onClick={toggleNotifications}
          className={`h-7 w-12 shrink-0 rounded-full transition-colors ${profile.notificationsEnabled ? 'bg-gold-500' : 'bg-night-600'}`}
        >
          <span
            className={`block h-5 w-5 rounded-full bg-night-50 transition-transform ${profile.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'}`}
          />
        </button>
      </Card>

      <div>
        <h3 className="mb-2 font-display font-bold text-night-50">Достижения</h3>
        <div className="grid grid-cols-2 gap-2">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = profile.unlockedAchievementIds.includes(a.id);
            return (
              <Card key={a.id} className={`text-center ${unlocked ? '' : 'opacity-40 grayscale'}`}>
                <p className="text-2xl">{a.icon}</p>
                <p className="mt-1 text-xs font-semibold text-night-100">{a.title}</p>
                <p className="text-[10px] text-night-400">{a.description}</p>
              </Card>
            );
          })}
        </div>
      </div>

      <p className="pb-4 text-center text-[11px] text-night-500">
        Атлант · {habits.length} привычек · {notes.length} заметок · {reminders.length} напоминаний
      </p>
    </div>
  );
};

export default ProfilePage;
