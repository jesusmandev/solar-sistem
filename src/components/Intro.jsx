import { useEffect, useState, useRef } from 'react';

export default function Intro({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 5000; // 5 segundos para llegar al 100%

    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);

      setProgress(currentProgress);

      if (elapsed < duration) {
        animationFrameRef.current = window.requestAnimationFrame(step);
      } else {
        // Al llegar a 100%, esperamos 3 segundos más antes de ocultar
        setTimeout(() => {
          setIsFadingOut(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 1000); // 1 segundo para el efecto fade out
        }, 3000); // 3 segundos de espera tras llegar al 100%
      }
    }

    animationFrameRef.current = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [onComplete]);

  return (
    <div
      className="intro-loading-container"
      style={{
        opacity: isFadingOut ? 0 : 1,
        pointerEvents: isFadingOut ? 'none' : 'auto'
      }}
    >
      <style>{`
        .intro-loading-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-image: url('/picture/intro/intro.png');
          background-color: #0d0f18;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: center;
          padding-bottom: 5vh;
          color: white;
          z-index: 9999;
          font-family: 'Montserrat', sans-serif;
          transition: opacity 1s ease-out;
          box-sizing: border-box;
        }

        .intro-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40%;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
          z-index: 2;
          pointer-events: none;
        }

        .intro-content-wrapper {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 80%;
          max-width: 600px;
        }

        .intro-title {
          font-size: 1.2rem;
          font-weight: 300;
          letter-spacing: 0.5rem;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
          color: #ffffff;
          text-align: center;
        }

        .intro-subtitle {
          font-size: 0.75rem;
          font-weight: 400;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
          color: #d4a373;
          margin-bottom: 2rem;
          text-align: center;
        }

        .intro-progress-bar-container {
          width: 100%;
          height: 10px;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 1rem;
          box-shadow: inset 0 1px 3px rgba(0,0,0,0.5);
        }

        .intro-progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #e39644, #fcd890);
          border-radius: 10px;
          box-shadow: 0 0 15px rgba(251, 179, 90, 0.5);
          transition: width 0.05s linear;
        }

        .intro-percentage {
          font-size: 0.9rem;
          font-weight: 300;
          letter-spacing: 0.1rem;
          margin-bottom: 1.5rem;
          color: #ffffff;
        }

        .intro-orbital-icon {
          width: 50px;
          height: 50px;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .intro-core {
          width: 8px;
          height: 8px;
          background-color: #fbb35a;
          border-radius: 50%;
          box-shadow: 0 0 10px #fbb35a;
          z-index: 5;
        }

        .intro-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(251, 179, 90, 0.4);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .intro-ring-1 {
          width: 40px;
          height: 15px;
          transform: translate(-50%, -50%) rotate(20deg);
          animation: introSpin1 4s linear infinite;
        }

        .intro-ring-2 {
          width: 30px;
          height: 10px;
          transform: translate(-50%, -50%) rotate(-45deg);
          animation: introSpin2 3s linear infinite;
        }

        .intro-orbit-dot {
          width: 3px;
          height: 3px;
          background-color: white;
          border-radius: 50%;
          position: absolute;
          top: -2px;
          left: 50%;
          box-shadow: 0 0 5px white;
        }

        @keyframes introSpin1 {
          0% { transform: translate(-50%, -50%) rotate(20deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(200deg) scale(1.05); }
          100% { transform: translate(-50%, -50%) rotate(380deg) scale(1); }
        }

        @keyframes introSpin2 {
          0% { transform: translate(-50%, -50%) rotate(-45deg); }
          100% { transform: translate(-50%, -50%) rotate(-405deg); }
        }

        .intro-pulse-text {
          animation: introPulseOpacity 2s infinite ease-in-out;
        }

        @keyframes introPulseOpacity {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }

        @media (max-width: 768px) {
          .intro-title { font-size: 1rem; letter-spacing: 0.3rem; }
          .intro-subtitle { font-size: 0.6rem; letter-spacing: 0.1rem; }
          .intro-content-wrapper { width: 90%; }
        }
      `}</style>

      <div className="intro-overlay" />

      <div className="intro-content-wrapper">
        <h1 className="intro-title">Preparando el viaje</h1>
        <h2 className="intro-subtitle intro-pulse-text">Conectando con el sistema solar</h2>

        <div className="intro-progress-bar-container">
          <div
            className="intro-progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="intro-percentage">{progress}%</div>

        <div className="intro-orbital-icon">
          <div className="intro-ring intro-ring-1">
            <div className="intro-orbit-dot" />
          </div>
          <div className="intro-ring intro-ring-2" />
          <div className="intro-core" />
        </div>
      </div>
    </div>
  );
}

