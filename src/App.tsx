import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppShell } from './components/layout/AppShell';
import { Landing } from './pages/Landing';
import { Explore } from './pages/Explore';
import { MyEvents } from './pages/MyEvents';
import { EventSpace } from './pages/EventSpace';
import { Discover } from './pages/Discover';
import { Connections } from './pages/Connections';
import { SkillsDirectory } from './pages/SkillsDirectory';
import { Chat } from './pages/Chat';
import { CreateEvent } from './pages/CreateEvent';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing — standalone, custom hero */}
          <Route path="/" element={<Landing />} />

          {/* App shell wraps all inner pages */}
          <Route element={<AppShell />}>
            <Route path="/explore" element={<Explore />} />
            <Route path="/my-events" element={<MyEvents />} />
            <Route path="/events/:eventId" element={<EventSpace />} />
            <Route path="/events/:id" element={<EventSpace />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/connections" element={<Connections />} />
            <Route path="/skills" element={<SkillsDirectory />} />
            <Route path="/skills/:skillName" element={<SkillsDirectory />} />
            <Route path="/chat/:personId" element={<Chat />} />
            <Route path="/create-event" element={<CreateEvent />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
