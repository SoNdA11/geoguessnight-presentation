import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const rules = [
  { text: '15 ROUNDS', color: '#00FF88', icon: '🎮' },
  { text: '45 SEGUNDOS', color: '#FF3333', icon: '⏱️' },
  { text: '📱 DECISÕES NO CELULAR', color: '#3B82F6', icon: '' },
  { text: '🖥️ PISTAS NA TELEVISÃO', color: '#F59E0B', icon: '' },
  { text: '🏆 UM CAMPEÃO', color: '#00FF88', icon: '' },
];

export default function S30Rules({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-md" style={{ width: '100%', maxWidth: 900, zIndex: 1, alignItems: 'center' }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            REGRAS <span className="green">FINAIS</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div className="separator" style={{ margin: '0 auto' }} />
        </Reveal>

        <div className="flex flex-col gap-md" style={{ width: '100%', maxWidth: 700 }}>
          {rules.map((rule, i) => (
            <Reveal key={i} at={2 + i} animation={i === 0 ? 'scale' : 'left'} delay={i * 100}>
              <div
                className="card"
                style={{
                  padding: '24px 32px',
                  textAlign: 'center',
                  border: `2px solid ${rule.color}30`,
                  background: `${rule.color}08`,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Glow effect on left */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 4,
                    background: rule.color,
                    borderRadius: '4px 0 0 4px',
                  }}
                />
                <span
                  className="title-lg"
                  style={{
                    color: rule.color,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    fontSize: '2.2rem',
                  }}
                >
                  {rule.text}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
