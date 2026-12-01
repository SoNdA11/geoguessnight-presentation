import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const terrainTypes = [
  { icon: '⛰️', label: 'Montanhas', color: '#3B82F6' },
  { icon: '🌾', label: 'Planícies', color: '#00FF88' },
  { icon: '🏜️', label: 'Desertos', color: '#F59E0B' },
  { icon: '🌋', label: 'Vulcões', color: '#FF3333' },
  { icon: '🏖️', label: 'Costa', color: '#06B6D4' },
];

export default function S14Terrain({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-blue">PISTA 10</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              O FORMATO DA TERRA{' '}
              <span className="cyan">CONTA UMA HISTÓRIA.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="flex gap-md" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {terrainTypes.map((t, i) => (
              <Reveal key={i} at={2 + i} animation="scale" delay={i * 80}>
                <div
                  className="tag"
                  style={{
                    background: `${t.color}10`,
                    border: `2px solid ${t.color}40`,
                    color: t.color,
                    borderRadius: 12,
                    padding: '12px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{t.icon}</span>
                  {t.label}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal at={4} animation="zoom">
          <div className="card" style={{ padding: '24px 32px', textAlign: 'center' }}>
            <div className="flow-row" style={{ justifyContent: 'center', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span
                className="tag"
                style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', color: '#3B82F6' }}
              >
                ⛰️ RELEVO
              </span>
              <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>×</span>
              <span
                className="tag"
                style={{ background: 'rgba(0,255,136,0.15)', border: '1px solid rgba(0,255,136,0.3)', color: '#00FF88' }}
              >
                🌿 VEGETAÇÃO
              </span>
              <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>×</span>
              <span
                className="tag"
                style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#F59E0B' }}
              >
                🏗️ INFRAESTRUTURA
              </span>
              <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>=</span>
              <span
                className="tag"
                style={{ background: 'rgba(0,255,136,0.2)', border: '2px solid rgba(0,255,136,0.5)', color: '#00FF88', fontWeight: 700, fontSize: '1.1rem' }}
              >
                🎯 REGIÃO PROVÁVEL
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
