import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider, useAppState } from '@/context/AppStateContext';
import { TabBar } from '@/components/layout/TabBar';
import { Celebration } from '@/components/ui/Celebration';
import { useDailyMotivation } from '@/hooks/useDailyMotivation';
import { ROUTES } from '@/constants/routes';
import OnboardingPage from '@/pages/OnboardingPage';
import HomePage from '@/pages/HomePage';
import HabitsPage from '@/pages/HabitsPage';
import GoalsPage from '@/pages/GoalsPage';
import NotesPage from '@/pages/NotesPage';
import ProfilePage from '@/pages/ProfilePage';

const Shell = () => {
  const { state } = useAppState();
  useDailyMotivation();

  if (!state.profile.onboarded) {
    return (
      <Routes>
        <Route path="*" element={<OnboardingPage />} />
      </Routes>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-md px-4 pb-24 pt-4">
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.habits} element={<HabitsPage />} />
          <Route path={ROUTES.goals} element={<GoalsPage />} />
          <Route path={ROUTES.notes} element={<NotesPage />} />
          <Route path={ROUTES.profile} element={<ProfilePage />} />
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </div>
      <TabBar />
      <Celebration />
    </>
  );
};

export const App = () => (
  <AppStateProvider>
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  </AppStateProvider>
);

export default App;
