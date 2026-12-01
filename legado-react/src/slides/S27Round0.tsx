import { Reveal } from '../engine/Presentation';

export const reveals = 8;

export default function S27Round0({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            <span className="green">ROUND 0</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <p className="title-lg center" style={{ color: 'rgba(255,255,255,0.8)' }}>
            PROFISSIONAL POR <span className="red">30 SEGUNDOS</span>
          </p>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="flex gap-md" style={{ justifyContent: 'center', marginTop: 8 }}>
            <span className="badge badge-green">🔒 NMPZ</span>
            <span className="badge badge-red">SEM MOVER</span>
            <span className="badge badge-blue">SEM ZOOM</span>
            <span className="badge badge-orange">SEM MAPA</span>
          </div>
        </Reveal>

        {/* Road scene placeholder */}
        <Reveal at={4} animation="fade">
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
            <div className="illust-road" style={{ maxWidth: 700, width: '100%', height: 200, position: 'relative', overflow: 'hidden' }}>
              {/* Sky gradient */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, #0f1a2e 0%, #1a2a3a 20%, #2a4a3a 40%, #4a6a4a 50%, #555 55%, #666 60%, #555 65%, #4a6a4a 70%, #2a4a3a 85%, #1a2a3a 100%)',
                  borderRadius: 16,
                }}
              />
              {/* Road center line */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '15%',
                  bottom: '15%',
                  width: 4,
                  transform: 'translateX(-50%)',
                  background: 'repeating-linear-gradient(180deg, #FFD700 0, #FFD700 16px, transparent 16px, transparent 32px)',
                }}
              />
              {/* Vegetation */}
              <div
                style={{
                  position: 'absolute',
                  left: 20,
                  top: 30,
                  fontSize: '2.5rem',
                  opacity: 0.4,
                }}
              >
                🌴
              </div>
              <div
                style={{
                  position: 'absolute',
                  right: 30,
                  top: 40,
                  fontSize: '2rem',
                  opacity: 0.3,
                }}
              >
                🌿
              </div>
            </div>
          </div>
        </Reveal>

        {/* Clues reveal */}
        <div className="flex flex-col gap-sm" style={{ width: '100%', maxWidth: 700, margin: '0 auto' }}>
          <Reveal at={5} animation="left">
            <div className="clue-item">
              <div className="clue-icon" style={{ background: 'rgba(0,255,136,0.12)' }}>🔍</div>
              <span className="clue-text">
                <span className="green">PISTA 1:</span>{' '}
                <span className="dim">Vegetação densa e tropical</span>
              </span>
            </div>
          </Reveal>
          <Reveal at={6} animation="left">
            <div className="clue-item">
              <div className="clue-icon" style={{ background: 'rgba(0,255,136,0.12)' }}>🔍</div>
              <span className="clue-text">
                <span className="green">PISTA 2:</span>{' '}
                <span className="dim">Postes de concreto com transformador</span>
              </span>
            </div>
          </Reveal>
          <Reveal at={7} animation="left">
            <div className="clue-item">
              <div className="clue-icon" style={{ background: 'rgba(0,255,136,0.12)' }}>🔍</div>
              <span className="clue-text">
                <span className="green">PISTA 3:</span>{' '}
                <span className="dim">Placa de trânsito amarela, formato único</span>
              </span>
            </div>
          </Reveal>
          <Reveal at={8} animation="scale">
            <div
              className="card-glow"
              style={{
                padding: '20px 28px',
                textAlign: 'center',
                border: '2px solid rgba(0,255,136,0.4)',
                background: 'rgba(0,255,136,0.08)',
              }}
            >
              <span className="title-md green" style={{ fontWeight: 800 }}>
                🇨🇴 COLÔMBIA
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
