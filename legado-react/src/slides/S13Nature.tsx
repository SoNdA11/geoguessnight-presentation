import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const natureFactors = [
  { icon: '🌳', label: 'Vegetação', desc: 'Floresta, savana, tundra, deserto', color: '#00FF88' },
  { icon: '🌦️', label: 'Clima', desc: 'Tropical, temperado, árido, polar', color: '#3B82F6' },
  { icon: '🏔️', label: 'Altitude', desc: 'Planície, serra,海拔 alta', color: '#F59E0B' },
  { icon: '🟤', label: 'Solo', desc: 'Vermelho, arenoso, vulcânico', color: '#F97316' },
  { icon: '🌎', label: 'Latitude', desc: 'Distância do equador', color: '#06B6D4' },
];

export default function S13Nature({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 09</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              UMA ÁRVORE NÃO TE DIZ{' '}
              <span className="green">O PAÍS.</span>
            </h2>
          </Reveal>

          <Reveal at={2} animation="fade">
            <h2 className="title-lg center red" style={{ marginTop: 4 }}>
              MAS PODE ELIMINAR METADE DO PLANETA.
            </h2>
          </Reveal>
        </div>

        <Reveal at={3} animation="left">
          <div className="flex gap-lg" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {natureFactors.map((f, i) => (
              <Reveal key={i} at={3 + i} animation="scale" delay={i * 100}>
                <div
                  style={{
                    background: `${f.color}08`,
                    border: `2px solid ${f.color}30`,
                    borderRadius: 16,
                    padding: '20px 24px',
                    textAlign: 'center',
                    minWidth: 140,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: '2rem' }}>{f.icon}</span>
                  <span className="title-sm" style={{ color: f.color }}>{f.label}</span>
                  <span className="body-md dim" style={{ fontSize: '0.8rem' }}>{f.desc}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal at={5} animation="zoom">
          <div
            className="card-glow"
            style={{
              textAlign: 'center',
              padding: '16px 28px',
              borderColor: 'rgba(0,255,136,0.3)',
            }}
          >
            <p className="title-md" style={{ color: 'var(--green)' }}>
              🧠 NATUREZA FUNCIONA COMO FILTRO —{' '}
              <span className="green">COMBINE COM OUTRAS PISTAS.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
