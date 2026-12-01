import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const archElements = [
  { icon: '🏠', label: 'Telhados', desc: 'Formato, material, inclinação' },
  { icon: '🧱', label: 'Muros', desc: 'Altura, estilo, acabamento' },
  { icon: '🚪', label: 'Cercas', desc: 'Madeira, metal, pedra' },
  { icon: '🛤️', label: 'Calçadas', desc: 'Pavimento, largura, cor' },
  { icon: '🏗️', label: 'Materiais', desc: 'Tijolo, madeira, concreto' },
  { icon: '📬', label: 'Caixas de correio', desc: 'Formato, cor, posição' },
];

const houseCards = [
  { style: '🏠', desc: 'Telhado de palha', region: 'Ásia tropical', color: '#00FF88', isOdd: false },
  { style: '🏢', desc: 'Prédio de concreto', region: 'Europa urbana', color: '#3B82F6', isOdd: true },
  { style: '🏡', desc: 'Casa de madeira', region: 'América do Norte', color: '#00FF88', isOdd: false },
  { style: '🏘️', desc: 'Casa de adobe', region: 'América do Sul', color: '#00FF88', isOdd: false },
];

export default function S12Architecture({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-orange">PISTA 08</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              CASAS TAMBÉM{' '}
              <span className="orange">DENUNCIAM</span>{' '}
              PAÍSES.
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="flex flex-col gap-sm" style={{ alignItems: 'center' }}>
            <span className="title-sm center dim">ELEMENTOS ARQUITETÔNICOS:</span>
            <div className="flex gap-md" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              {archElements.map((el, i) => (
                <div
                  key={i}
                  className="tag"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    padding: '6px 12px',
                    fontSize: '0.9rem',
                  }}
                >
                  <span>{el.icon}</span>
                  <span style={{ fontWeight: 600 }}>{el.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal at={3} animation="right">
          <div className="card" style={{ padding: '20px 28px' }}>
            <span className="title-sm center green" style={{ display: 'block', marginBottom: 16 }}>
              🧩 QUIZ: QUAL IMAGEM NÃO PERTENCE AO GRUPO?
            </span>
            <div className="flex gap-md" style={{ justifyContent: 'center' }}>
              {houseCards.map((card, i) => (
                <Reveal key={i} at={4 + i} animation="scale" delay={i * 120}>
                  <div
                    style={{
                      background: card.isOdd ? 'rgba(255,51,51,0.1)' : 'rgba(0,255,136,0.05)',
                      border: `2px solid ${card.isOdd ? '#FF3333' : 'rgba(255,255,255,0.1)'}`,
                      borderRadius: 12,
                      padding: '20px 16px',
                      textAlign: 'center',
                      width: 160,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: '2.2rem' }}>{card.style}</span>
                    <span className="body-md" style={{ fontWeight: 600 }}>{card.desc}</span>
                    <span className="body-md dim" style={{ fontSize: '0.75rem' }}>{card.region}</span>
                    {card.isOdd && revealIndex >= 5 && (
                      <span
                        className="badge-red"
                        style={{
                          marginTop: 4,
                          fontSize: '0.7rem',
                          background: 'rgba(255,51,51,0.2)',
                          border: '1px solid rgba(255,51,51,0.4)',
                          borderRadius: 6,
                          padding: '2px 8px',
                        }}
                      >
                        ❌ PRÉDIO URBANO
                      </span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
