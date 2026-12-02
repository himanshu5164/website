import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { StoreProvider } from './lib/store.jsx';
import ContentsPage from './pages/ContentsPage.jsx';
import ChapterPage from './pages/ChapterPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import Celebrate from './components/Celebrate.jsx';

// Hash routes work on any static host (GitHub Pages, Netlify) with no server config.
export default function App() {
  return (
    <StoreProvider>
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <Routes>
            <Route path="/" element={<ContentsPage />} />
            <Route path="/chapter/:id" element={<ChapterPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Celebrate />
        </HashRouter>
      </MotionConfig>
    </StoreProvider>
  );
}
