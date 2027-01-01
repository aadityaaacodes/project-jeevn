import { Navigate, Route, Routes } from 'react-router-dom';
import { DailyDataProvider } from './context/DailyDataContext';
import Layout from './components/layout/Layout';
import SummaryPage from './pages/SummaryPage';
import NutritionPage from './pages/NutritionPage';

export default function App() {
  return (
    <DailyDataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<SummaryPage />} />
          <Route path="nutrition" element={<NutritionPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </DailyDataProvider>
  );
}
