import { Reveal } from '../engine/Presentation';

export const reveals = 4;

const modes = [
  {
    icon: '🚶',
    name: 'MOVING',
    desc: 'Pode explorar. Quanto mais informação, melhor.',
    color: '#3B82F6',
    isHighlight: false,
  },
  {
    icon: '🚫',
    name: 'NO MOVE',
    desc: 'Não pode se movimentar. Tudo o que você precisa está perto.',
    color: '#F59E0B',
    isHighlight: false,
  },
  {
    icon: '🔒',
    name: 'NMPZ',
    desc: 'No Move, Pan or Zoom. Olhou. Pensou. Decidiu.',
    color: '#00FF88',
    isHighlight: true,
  },
];

export default function S20Modes({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              MODOS QUE OS{' '}
              <span className="green">PROFISSIONAIS</span>{' '}
              JOGAM
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="fade">
          <div className="flex gap-lg" style={{ justifyContent: 'center', alignItems: 'stretch' }}>
            {modes.map((mode, i) => (
              <Reveal key={i} at={2 + i} animation="scale" delay={i * 150}>
                <div
                  className={mode.isHighlight ? 'card-glow' : 'card'}
                  style={{
                    flex: 1,
                    minWidth: 220,
                    maxWidth: 300,
                    padding: '28px 24px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                    border: mode.isHighlight
                      ? '2px solid rgba(0,255,136,0.5)'
                      : `2px solid ${mode.color}30`,
                    background: mode.isHighlight
                      ? 'rgba(0,255,136,0.08)'
                      : `${mode.color}08`,
                    transform: mode.isHighlight ? 'scale(1.05)' : undefined,
                    position: 'relative',
                  }}
                >
                  {mode.isHighlight && (
                    <div
                      className="animate-glow"
                      style={{
                        position: 'absolute',
                        inset: -2,
                        borderRadius: 16,
                        border: '2px solid rgba(0,255,136,0.4)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  <span style={{ fontSize: '2.8rem' }}>{mode.icon}</span>

                  <span
                    className="title-lg"
                    style={{
                      color: mode.color,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      fontSize: '1.3rem',
                    }}
                  >
                    {mode.name}
                  </span>

                  <span className="body-md" style={{ fontSize: '0.9rem', lineHeight: 1.4, color: 'rgba(255,255,255,0.7)' }}>
                    {mode.desc}
                  </span>

                  {mode.isHighlight && (
                    <div
                      className="badge badge-green"
                      style={{ marginTop: 4, fontSize: '0.7rem' }}
                    >
                      ✨ MAIS SIMILAR AO GEOGUESSNIGHT
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
