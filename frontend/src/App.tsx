import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Studio from './pages/Studio';
import Signals from './pages/Signals';
import Effects from './pages/Effects';
import Compare from './pages/Compare';
import Theory from './pages/Theory';
import Settings from './pages/Settings';
import NoiseRemover from './pages/NoiseRemover';
import MicCapture from './pages/MicCapture';
import About from './pages/About';
import OriginalWorkstation from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';
import { AudioPlayerProvider } from './hooks/useAudioPlayer';
import { useAudioStore } from './store/useAudioStore';

function Workspace() {
  const initialize = useAudioStore((state) => state.initialize);
  const undo = useAudioStore((state) => state.undo);
  const redo = useAudioStore((state) => state.redo);
  const { pathname } = useLocation();
  useEffect(() => { void initialize(); }, [initialize]);
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (main) { main.scrollTop = 0; main.scrollLeft = 0; }
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.matches('input, textarea, select')) return;
      const key = event.key.toLowerCase();
      if (key === 'z') { event.preventDefault(); void (event.shiftKey ? redo() : undo()); }
      else if (key === 'y') { event.preventDefault(); void redo(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo]);
  return <AudioPlayerProvider><AppShell><Outlet /></AppShell></AudioPlayerProvider>;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <Routes>
        <Route element={<Workspace />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/signals" element={<Signals />} />
          <Route path="/mic-capture" element={<MicCapture />} />
          <Route path="/effects" element={<Effects />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/theory" element={<Theory />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/noise-remover" element={<NoiseRemover />} />
          <Route path="/about" element={<About />} />

          <Route path="*" element={<div><h1>Page not found</h1><a href="/">Return to Dashboard</a></div>} />
        </Route>
        <Route path="/workstation" element={<><a className="block p-3 text-center text-sm underline" href="/studio">Return to Studio</a><OriginalWorkstation /></>} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
  );
}
