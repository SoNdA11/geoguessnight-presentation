import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const roadClues = [
  { color: '#FFD700', label: 'Linhas amarelas', desc: 'Centro da via' },
  { color: '#FFFFFF', label: 'Linhas brancas', desc: 'Bordas da via' },
  { color: '#00FF88', label: 'Linhas centrais', desc: 'Separação de faixas' },
  { color: '#F59E0B', label: 'Acostamento', desc: 'Margem da estrada' },
  { color: '#06B6D4', label: 'Qualidade do asfalto', desc: 'Indica país/região' },
];

export default function S06Roads({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md">
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 02</span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <h2 className="title-xl center green">ESTRADAS FALAM.</h2>
          </Reveal>
        </div>

        <Reveal at={3} animation="fade">
          <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
            {/* CSS Road Illustration */}
            <div
              style={{
                width: 700,
                maxWidth: '90%',
                height: 200,
                background: '#555',
                borderRadius: 12,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Yellow center lines */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 0,
                  bottom: 0,
                  width: 6,
                  transform: 'translateX(-50%)',
                  background: 'repeating-linear-gradient(180deg, #FFD700 0, #FFD700 30px, transparent 30px, transparent 50px)',
                }}
              />
              {/* White edge lines */}
              <div
                style={{
                  position: 'absolute',
                  left: 30,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  background: 'repeating-linear-gradient(180deg, #fff 0, #fff 25px, transparent 25px, transparent 45px)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 30,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  background: 'repeating-linear-gradient(180deg, #fff 0, #fff 25px, transparent 25px, transparent 45px)',
                }}
              />
              {/* Shoulder */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 30,
                  background: '#6a6a5a',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: 30,
                  background: '#6a6a5a',
                }}
              />
            </div>
          </div>
        </Reveal>

        <div className="comparison">
          <Reveal at={4} animation="left">
            <div className="flex flex-col gap-sm">
              {roadClues.slice(0, 3).map((clue, i) => (
                <div key={i} className="clue-item">
                  <div
                    className="clue-icon"
                    style={{ background: `${clue.color}20`, border: `1px solid ${clue.color}40` }}
                  >
                    <div style={{ width: 16, height: 16, background: clue.color, borderRadius: 4 }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="clue-text" style={{ color: clue.color }}>{clue.label}</span>
                    <span className="body-md dim" style={{ fontSize: '0.85rem' }}>{clue.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal at={4} animation="right">
            <div className="flex flex-col gap-sm">
              {roadClues.slice(3).map((clue, i) => (
                <div key={i} className="clue-item">
                  <div
                    className="clue-icon"
                    style={{ background: `${clue.color}20`, border: `1px solid ${clue.color}40` }}
                  >
                    <div style={{ width: 16, height: 16, background: clue.color, borderRadius: 4 }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="clue-text" style={{ color: clue.color }}>{clue.label}</span>
                    <span className="body-md dim" style={{ fontSize: '0.85rem' }}>{clue.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal at={5} animation="zoom">
          <p className="title-md center orange" style={{ marginTop: 10 }}>
            O QUE ESTA ESTRADA ESTÁ TENTANDO NOS DIZER?
          </p>
        </Reveal>
      </div>
    </div>
  );
}
