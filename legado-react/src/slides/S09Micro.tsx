import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const microItems = [
  { icon: '🟡', text: 'Bollards (pilaretes de segurança)', color: '#F59E0B' },
  { icon: '🔷', text: 'Delineadores (separadores de faixa)', color: '#3B82F6' },
  { icon: '🛡️', text: 'Guardrails (guarda-corpos)', color: '#06B6D4' },
  { icon: '⬜', text: 'Meio-fios (bordas de calçada)', color: '#9CA3AF' },
  { icon: '🪧', text: 'Pequenos sinais auxiliares', color: '#00FF88' },
];

export default function S09Micro({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md">
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 05</span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <h2 className="title-xl center">
              O PAÍS ESTÁ ESCONDIDO{' '}
              <span className="green">NOS DETALHES.</span>
            </h2>
          </Reveal>
        </div>

        {/* Zoom progression visual */}
        <Reveal at={3} animation="fade">
          <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
            <div
              style={{
                width: 500,
                maxWidth: '90%',
                height: 180,
                background: 'linear-gradient(180deg, #1a2a3a 0%, #2d4a3a 30%, #4a6a4a 50%, #666 55%, #555 60%, #666 65%, #4a6a4a 70%, #2d4a3a 100%)',
                borderRadius: 12,
                position: 'relative',
                overflow: 'hidden',
                border: '2px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Road */}
              <div style={{ position: 'absolute', left: '35%', right: '35%', top: 0, bottom: 0, background: '#555' }} />
              {/* Red circle highlight - appears later */}
              <Reveal at={5} animation="scale">
                <div
                  style={{
                    position: 'absolute',
                    right: 80,
                    bottom: 50,
                    width: 60,
                    height: 60,
                    border: '3px solid var(--red)',
                    borderRadius: '50%',
                    animation: 'redCircle 0.6s ease forwards',
                    boxShadow: '0 0 20px rgba(255,51,51,0.4)',
                  }}
                />
              </Reveal>
            </div>
          </div>
        </Reveal>

        <Reveal at={4} animation="fade">
          <div className="flex flex-col gap-sm" style={{ maxWidth: 600, width: '100%', margin: '0 auto' }}>
            {microItems.map((item, i) => (
              <div
                key={i}
                className="clue-item"
                style={{ borderBottom: i === microItems.length - 1 ? 'none' : undefined }}
              >
                <div
                  className="clue-icon"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                </div>
                <span className="clue-text" style={{ color: item.color }}>{item.text}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={6} animation="zoom">
          <p className="title-xl center green" style={{ marginTop: 10 }}>
            ERA ISSO AQUI.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
