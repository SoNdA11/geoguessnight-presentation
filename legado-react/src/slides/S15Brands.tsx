import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const brandExamples = [
  { icon: '🏪', label: 'Supermercados', desc: 'Walmart, Tesco, Carrefour, Mercadona' },
  { icon: '🏦', label: 'Bancos', desc: 'Santander, ING, Commonwealth' },
  { icon: '⛽', label: 'Postos', desc: 'Shell, BP, Pemex, Caltex' },
  { icon: '💊', label: 'Farmácias', desc: 'Boots, Chemist, Droga Raia' },
  { icon: '📱', label: 'Operadoras', desc: 'Vodafone, Claro, Telstra' },
  { icon: '🚌', label: 'Transporte', desc: 'Formas e cores de ônibus' },
];

const quizCards = [
  { brand: 'LIDL', color: '#F59E0B', region: 'Europa', isCorrect: false },
  { brand: 'WALMART', color: '#3B82F6', region: 'América do Norte', isCorrect: false },
  { brand: 'MERCADONA', color: '#00FF88', region: 'Espanha', isCorrect: true },
  { brand: 'WOOLWORTHS', color: '#06B6D4', region: 'África do Sul/Austrália', isCorrect: false },
];

export default function S15Brands({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-red" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-orange">PISTA 11</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              ÀS VEZES O PAÍS ESTÁ ESCONDIDO{' '}
              <span className="orange">EM UMA LOJA.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="comparison" style={{ alignItems: 'stretch' }}>
            <div className="flex flex-col gap-sm" style={{ flex: 1 }}>
              {brandExamples.map((b, i) => (
                <div key={i} className="clue-item" style={{ borderBottom: i === brandExamples.length - 1 ? 'none' : undefined }}>
                  <div className="clue-icon">{b.icon}</div>
                  <div className="flex flex-col">
                    <span className="clue-text" style={{ fontWeight: 600 }}>{b.label}</span>
                    <span className="body-md dim" style={{ fontSize: '0.8rem' }}>{b.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <Reveal at={3} animation="right">
              <div className="card" style={{ flex: 1, padding: '20px 24px' }}>
                <span className="title-sm center green" style={{ display: 'block', marginBottom: 16 }}>
                  🏪 QUIZ DE MARCAS
                </span>
                <div className="flex gap-md" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                  {quizCards.map((card, i) => (
                    <Reveal key={i} at={4 + i} animation="scale" delay={i * 100}>
                      <div
                        style={{
                          background: `${card.color}10`,
                          border: `2px solid ${card.color}30`,
                          borderRadius: 10,
                          padding: '14px 18px',
                          textAlign: 'center',
                          minWidth: 120,
                        }}
                      >
                        <span className="title-sm" style={{ color: card.color, fontWeight: 700 }}>
                          {card.brand}
                        </span>
                        <span className="body-md dim" style={{ display: 'block', marginTop: 4, fontSize: '0.75rem' }}>
                          {card.region}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
