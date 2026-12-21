import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';
import { LineDetailPage } from './pages/LineDetailPage';
import { AtelierPage } from './pages/AtelierPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/linhas/:slug" element={<LineDetailPage />} />
        <Route path="/atelie" element={<AtelierPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </SiteLayout>
  );
}
