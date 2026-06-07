import { Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { useAuth } from './context/Auth.jsx';
import { useTheme } from './context/Theme.jsx';
import SignIn from './pages/SignIn.jsx';
import Setup from './pages/Setup.jsx';
import Home from './pages/Home.jsx';
import Partners from './pages/Partners.jsx';
import Osce from './pages/Osce.jsx';
import Connections from './pages/Connections.jsx';
import Profile from './pages/Profile.jsx';

function TabBar() {
  const tabs = [
    ['/home', '⌂', 'Home'],
    ['/partners', '⚯', 'Partners'],
    ['/osce', '🎭', 'OSCE'],
    ['/connections', '👥', 'Connect'],
    ['/profile', '○', 'Profile'],
  ];
  return (
    <nav className="tabbar">
      {tabs.map(([to, ic, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="ic">{ic}</span>{label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function App() {
  const { user, loading } = useAuth();
  const { mode, toggle } = useTheme();

  if (loading) return <div className="app"><div className="center">Loading…</div></div>;

  // not signed in
  if (!user) {
    return (
      <div className="app">
        <button className="themebtn" onClick={toggle}>{mode === 'dark' ? '☀️' : '🌙'}</button>
        <Routes>
          <Route path="*" element={<SignIn />} />
        </Routes>
      </div>
    );
  }

  // signed in but profile not set up
  if (!user.profile_complete) {
    return (
      <div className="app">
        <Routes>
          <Route path="*" element={<Setup />} />
        </Routes>
      </div>
    );
  }

  // main app
  return (
    <div className="app">
      <button className="themebtn" onClick={toggle}>{mode === 'dark' ? '☀️' : '🌙'}</button>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/osce" element={<Osce />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <TabBar />
    </div>
  );
}
