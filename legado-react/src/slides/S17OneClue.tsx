import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const comboClues = [
  { icon: '🌴', label: 'Vegetação tropical', color: '#00FF88' },
  { icon: '🚘', label: 'Direção', color: '#3B82F6' },
  { icon: '🛣️', label: 'Estrada', color: '#F59E0B' },
  { icon: '🪧', label: 'Idioma', color: '#F97316' },
  { icon: '🚗', label: 'Street View Meta', color: '#06B6D4' },
];

export default function S17OneClue({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-red" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              O MAIOR ERRO É CONFIAR EM{' '}
              <span className="red">UMA ÚNICA PISTA.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="comparison" style={{ alignItems: 'stretch' }}>
            {/* Wrong way */}
            <div className="flex flex-col gap-md" style={{ flex: 1 }}>
              <span className="title-sm center red">❌ CAMINHO ERRADO</span>
              <div
                className="card"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderColor: 'rgba(255,51,51,0.3)',
                  background: 'rgba(255,51,51,0.05)',
                }}
              >
                <p className="body-lg center" style={{ fontSize: '1.3rem' }}>
                  🌴 "Tem palmeiras."<br />
                  <span className="red" style={{ fontWeight: 700, fontSize: '1.1rem' }}>→ É Brasil.</span>
                </p>
              </div>
            </div>

            <div className="vs-divider" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px' }}>
              <span className="title-lg dim" style={{ fontSize: '1.5rem' }}>VS</span>
            </div>

            {/* Right way */}
            <div className="flex flex-col gap-md" style={{ flex: 1.3 }}>
              <span className="title-sm center green">🧠 CAMINHO CERTO</span>
              <div
                className="card-glow"
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                {comboClues.map((clue, i) => (
                  <Reveal key={i} at={3 + i} animation="right" delay={i * 80}>
                    <div className="clue-item" style={{ borderBottom: i === comboClues.length - 1 ? 'none' : undefined }}>
                      <div className="clue-icon">{clue.icon}</div>
                      <span className="clue-text" style={{ fontWeight: 600 }}>{clue.label}</span>
                    </div>
                  </Reveal>
                ))}

                <Reveal at={4} animation="zoom">
                  <div style={{ textAlign: 'center', marginTop: 8 }}>
                    <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>=</span>
                  </div>
                </Reveal>

                <Reveal at={4} animation="zoom">
                  <div
                    className="tag"
                    style={{
                      background: 'rgba(0,255,136,0.15)',
                      border: '2px solid rgba(0,255,136,0.4)',
                      color: '#00FF88',
                      fontWeight: 700,
                      textAlign: 'center',
                      padding: '8px 16px',
                    }}
                  >
                    🎯 HIPÓTESE FUNDADA
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={6} animation="zoom">
          <div className="card-glow" style={{ textAlign: 'center', padding: '16px 28px', borderColor: 'rgba(0,255,136,0.3)' }}>
            <p className="title-md" style={{ fontStyle: 'italic', color: 'var(--green)' }}>
              "Nenhuma pista precisa ser perfeita.<br />
              Várias pistas medianas podem levar à resposta certa."
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
