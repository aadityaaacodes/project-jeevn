import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import SummaryPage from './pages/SummaryPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SummaryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
