import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const signLevels = [
  { level: 1, label: 'FORMATO', desc: 'Retangular, circular, triangular', icon: '🔷', color: '#3B82F6' },
  { level: 2, label: 'COR', desc: 'Vermelho = proibição, azul = obrigação', icon: '🎨', color: '#F59E0B' },
  { level: 3, label: 'SÍMBOLO', desc: 'Pictogramas e ícones únicos', icon: '🔣', color: '#06B6D4' },
  { level: 4, label: 'TEXTO', desc: 'Idioma, fonte, ortografia', icon: '🔤', color: '#00FF88' },
  { level: 5, label: 'RESPOSTA', desc: 'País identificado', icon: '🎯', color: '#FF3333' },
];

export default function S10Signs({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-red" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 06</span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <h2 className="title-xl center">
              UMA PLACA PODE ENTREGAR{' '}
              <span className="green">UM PAÍS INTEIRO.</span>
            </h2>
          </Reveal>
        </div>

        <div className="comparison">
          {/* Sign illustration - progressive analysis */}
          <Reveal at={3} animation="left">
            <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
              {/* Sign being analyzed */}
              <div
                style={{
                  width: 280,
                  height: 200,
                  background: 'var(--bg-card)',
                  borderRadius: 16,
                  border: '2px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Sign shape */}
                <div
                  style={{
                    width: 120,
                    height: 120,
                    background: '#228B22',
                    border: '4px solid #fff',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <span style={{ fontSize: '2.5rem' }}>⛪</span>
                  {/* Analysis layers */}
                  <Reveal at={3} animation="fade">
                    <div
                      style={{
                        position: 'absolute',
                        inset: -8,
                        border: '2px dashed var(--cyan)',
                        borderRadius: 12,
                        pointerEvents: 'none',
                      }}
                    />
                  </Reveal>
                  <Reveal at={4} animation="scale">
                    <div
                      style={{
                        position: 'absolute',
                        inset: -16,
                        border: '2px dashed var(--orange)',
                        borderRadius: 16,
                        pointerEvents: 'none',
                      }}
                    />
                  </Reveal>
                </div>

                {/* Zoom labels */}
                <Reveal at={3} animation="fade" className="">
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      background: 'rgba(6,182,212,0.2)',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontSize: '0.7rem',
                      color: 'var(--cyan)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    NÍVEL 1
                  </div>
                </Reveal>
                <Reveal at={4} animation="fade" className="">
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      background: 'rgba(245,158,11,0.2)',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontSize: '0.7rem',
                      color: 'var(--orange)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    NÍVEL 2
                  </div>
                </Reveal>
              </div>
            </div>
          </Reveal>

          {/* Progressive reveal levels */}
          <Reveal at={3} animation="right">
            <div className="flex flex-col gap-sm">
              {signLevels.map((level, i) => (
                <Reveal key={i} at={3 + i} animation="right" delay={i * 100}>
                  <div
                    className="clue-item"
                    style={{
                      borderBottom: i === signLevels.length - 1 ? 'none' : undefined,
                      opacity: revealIndex >= 3 + i ? 1 : 0.3,
                      transition: 'opacity 0.5s ease',
                    }}
                  >
                    <div
                      className="clue-icon"
                      style={{
                        background: `${level.color}15`,
                        border: `1px solid ${level.color}30`,
                        color: level.color,
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                      }}
                    >
                      {level.level}
                    </div>
                    <div className="flex flex-col">
                      <span className="clue-text" style={{ color: level.color, fontWeight: 600 }}>
                        {level.icon} {level.label}
                      </span>
                      <span className="body-md dim" style={{ fontSize: '0.85rem' }}>{level.desc}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal at={6} animation="zoom">
          <p className="title-md center green" style={{ marginTop: 10 }}>
            CADA CAMADA UMA NOVA PISTA. CADA PISTA UM PAÍS.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
