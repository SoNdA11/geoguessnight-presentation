import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const metaClues = [
  { icon: '🚗', text: 'Parte do carro visível no frame' },
  { icon: '📡', text: 'Antenas e racks no teto' },
  { icon: '🔲', text: 'Barras de identificação do veículo' },
  { icon: '🪞', text: 'Espelhos e angle da câmera' },
  { icon: '📷', text: 'Geração da câmera (1ª, 2ª, 3ª)' },
  { icon: '🔄', text: 'Distorsão e qualidade da imagem' },
];

export default function S05GoogleCar({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md">
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 01</span>
          </Reveal>

          <Reveal at={2} animation="slide-up">
            <h2 className="title-lg">
              VOCÊ ESTÁ OLHANDO PARA <span className="green">O LUGAR.</span>
            </h2>
          </Reveal>

          <Reveal at={3} animation="slide-up">
            <h2 className="title-lg">
              O PROFISSIONAL ESTÁ OLHANDO PARA <span className="cyan">A CÂMERA.</span>
            </h2>
          </Reveal>
        </div>

        <div className="comparison">
          <Reveal at={4} animation="left">
            <div className="flex flex-col gap-md">
              <div className="illust-road" style={{ height: 200, position: 'relative', overflow: 'hidden' }}>
                {/* Highlight area for car reflection */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '25%',
                    right: '25%',
                    height: 60,
                    background: 'rgba(0,255,136,0.15)',
                    border: '2px solid var(--green)',
                    borderRadius: '8px 8px 0 0',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: '30%',
                    right: '30%',
                    height: 40,
                    background: 'rgba(0,0,0,0.3)',
                    borderRadius: 6,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--green)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                  }}
                >
                  GOOGLE CAR
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal at={4} animation="right">
            <div className="flex flex-col gap-sm">
              {metaClues.map((item, i) => (
                <Reveal key={i} at={5 + Math.floor(i / 3)} animation="right" delay={i * 60}>
                  <div className="clue-item" style={{ borderBottom: i === metaClues.length - 1 ? 'none' : undefined }}>
                    <div className="clue-icon">{item.icon}</div>
                    <span className="clue-text">{item.text}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal at={6} animation="fade">
          <div className="card" style={{ width: '100%', textAlign: 'center', padding: 20 }}>
            <p className="body-lg" style={{ fontStyle: 'italic' }}>
              "Vocês estão olhando para a montanha.{' '}
              <span className="green">O profissional está olhando para dois pixels no canto da tela.</span>"
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
