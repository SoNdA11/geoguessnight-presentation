import { Reveal } from '../engine/Presentation';

export const reveals = 10;

const proItems = [
  { icon: '🚗', text: 'Google Car' },
  { icon: '🛣️', text: 'Linhas da estrada' },
  { icon: '🚘', text: 'Direção do trânsito' },
  { icon: '⚡', text: 'Postes' },
  { icon: '🌳', text: 'Vegetação' },
  { icon: '🏠', text: 'Arquitetura' },
  { icon: '🪧', text: 'Placas' },
];

export default function S04NoobVsPro({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="comparison">
          {/* Left - Noob */}
          <Reveal at={1} animation="left">
            <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
              <h2 className="title-md">👤 JOGADOR NORMAL</h2>
              <div className="card" style={{ width: '100%', textAlign: 'center', minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p className="body-lg dim" style={{ fontSize: '1.5rem' }}>
                  "Tem uma estrada."
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right - Pro */}
          <Reveal at={2} animation="right">
            <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
              <h2 className="title-md green">🧠 PROFISSIONAL</h2>
              <div className="card-glow" style={{ width: '100%', minHeight: 200 }}>
                <div className="flex flex-col gap-sm">
                  {proItems.map((item, i) => (
                    <Reveal key={i} at={3 + i} animation="right" delay={i * 80}>
                      <div className="clue-item" style={{ borderBottom: i === proItems.length - 1 ? 'none' : undefined }}>
                        <div className="clue-icon">{item.icon}</div>
                        <span className="clue-text">{item.text}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal at={10} animation="fade">
          <p className="title-md center green" style={{ marginTop: 10 }}>
            A MESMA IMAGEM. DOIS MUNDOS DIFERENTES.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
