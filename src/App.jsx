import { useState } from 'react';
import SolarSystem from './components/SolarSystem.jsx';
import Intro from './components/Intro.jsx';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div style={{
      minHeight: '100vh',
      minWidth: '100vw',
      margin: 0,
      padding: 0,
      background: '#000',
      color: '#fff',
      fontFamily: "'Segoe UI', Arial, sans-serif",
      overflow: 'hidden',
      position: 'relative'
    }}>
      <SolarSystem />
      {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
    </div>
  );
}
