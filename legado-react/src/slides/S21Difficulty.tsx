import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const modes = [
  {
    icon: '🚶',
    name: 'MOVING',
    verdict: 'MAIS POSSIBILIDADES',
    desc: 'Explorar. Coletar. Conectar.',
    color: '#3B82F6',
  },
  {
    icon: '🚫',
    name: 'NO MOVE',
    verdict: 'MENOS INFORMAÇÃO',
    desc: 'Olhou uma vez. Agora decida.',
    color: '#F59E0B',
  },
  {
    icon: '🔒',
    name: 'NMPZ',
    verdict: 'MÁXIMA PRESSÃO',
    desc: 'Sem movimento. Sem zoom. Sem mapa.',
    color: '#00FF88',
  },
];

export default function S21Difficulty({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            QUAL É O{' '}
            <span className="green">MAIS DIFÍCIL?</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <p className="title-md center dim" style={{ marginTop: -8 }}>
            QUAL VOCÊ ACHA QUE É O MAIS DIFÍCIL?
          </p>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="flex gap-lg" style={{ justifyContent: 'center', marginTop: 16 }}>
            {modes.map((mode, i) => (
              <div
                key={i}
                className="card"
                style={{
                  flex: 1,
                  maxWidth: 300,
                  textAlign: 'center',
                  padding: '28px 24px',
                  border: `2px solid ${mode.color}40`,
                  background: `${mode.color}08`,
                }}
              >
                <span style={{ fontSize: '2.6rem' }}>{mode.icon}</span>
                <div
                  className="title-sm"
                  style={{ color: mode.color, fontWeight: 700, marginTop: 8, letterSpacing: '0.06em' }}
                >
                  {mode.name}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={4} animation="zoom">
          <div className="flex gap-lg" style={{ justifyContent: 'center', marginTop: 12 }}>
            {modes.map((mode, i) => (
              <div
                key={i}
                className="card-glow"
                style={{
                  flex: 1,
                  maxWidth: 300,
                  textAlign: 'center',
                  padding: '24px 20px',
                  border: `2px solid ${mode.color}60`,
                  background: `${mode.color}10`,
                }}
              >
                <div
                  className="title-sm"
                  style={{ color: mode.color, fontWeight: 700, letterSpacing: '0.04em' }}
                >
                  {mode.verdict}
                </div>
                <div className="body-md dim" style={{ marginTop: 8, fontSize: '0.95rem' }}>
                  {mode.desc}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={5} animation="fade">
          <p className="title-md center green" style={{ marginTop: 8 }}>
            QUANTO MENOS VOCÊ PODE FAZER, MAIS PENSA.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
