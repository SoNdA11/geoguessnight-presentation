import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const poleTypes = [
  { type: '🪵', label: 'Madeira', desc: 'América do Sul, leste europeu', color: '#F59E0B' },
  { type: '🏗️', label: 'Concreto', desc: 'Europa ocidental, Brasil', color: '#3B82F6' },
  { type: '⚙️', label: 'Metal', desc: 'EUA, Japão, Coreia', color: '#06B6D4' },
];

const poleDetails = [
  { icon: '🔲', text: 'Formato: redondo, octogonal, rectangular' },
  { icon: '🕳️', text: 'Furos na estrutura' },
  { icon: '🔌', text: 'Fiação e transformadores' },
  { icon: '📐', text: 'Ângulo e inclinação' },
];

export default function S08Poles({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md">
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 04</span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <h2 className="title-xl center">
              SIM. ELES OLHAM PARA{' '}
              <span className="green">OS POSTES.</span>
            </h2>
          </Reveal>

          <Reveal at={2} animation="fade">
            <p className="subtitle center dim" style={{ marginTop: -10 }}>
              Sério. Os postes. 🪧
            </p>
          </Reveal>
        </div>

        <Reveal at={3} animation="fade">
          <div className="comparison">
            {poleTypes.map((pole, i) => (
              <div
                key={i}
                className="card"
                style={{
                  textAlign: 'center',
                  padding: 24,
                  borderColor: `${pole.color}30`,
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>{pole.type}</div>
                <h3 className="title-sm" style={{ color: pole.color, marginBottom: 8 }}>{pole.label}</h3>
                <p className="body-md dim" style={{ fontSize: '0.9rem' }}>{pole.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={4} animation="slide-up">
          <div className="card-glow" style={{ width: '100%' }}>
            <div className="flex flex-col gap-sm">
              {poleDetails.map((detail, i) => (
                <div key={i} className="clue-item" style={{ borderBottom: i === poleDetails.length - 1 ? 'none' : undefined }}>
                  <div className="clue-icon">{detail.icon}</div>
                  <span className="clue-text">{detail.text}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal at={5} animation="zoom">
          <p className="title-md center orange" style={{ marginTop: 10 }}>
            QUAL DESSES DETALHES VOCÊ TERIA NOTADO?
          </p>
        </Reveal>
      </div>
    </div>
  );
}
