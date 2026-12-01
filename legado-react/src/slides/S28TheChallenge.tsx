import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const lines = [
  { text: 'VOCÊS APRENDERAM AS PISTAS.', color: 'rgba(255,255,255,0.7)' },
  { text: 'VIRAM COMO OS PROFISSIONAIS JOGAM.', color: 'rgba(255,255,255,0.7)' },
  { text: 'MAS TEM UM PROBLEMA.', color: '#FF3333' },
  { text: 'SABER A TEORIA É FÁCIL.', color: 'rgba(255,255,255,0.5)' },
  { text: 'ACERTAR EM 45 SEGUNDOS...', color: '#F59E0B' },
  { text: 'É OUTRA HISTÓRIA.', color: '#00FF88' },
];

export default function S28TheChallenge({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative', background: '#060A14' }}>
      {/* Dark atmospheric background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(10,14,26,0.8) 0%, #060A14 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="flex flex-col gap-lg"
        style={{
          width: '100%',
          maxWidth: 900,
          zIndex: 1,
          alignItems: 'center',
        }}
      >
        {lines.map((line, i) => (
          <Reveal key={i} at={i + 1} animation={i === 2 ? 'scale' : 'fade'}>
            <div
              style={{
                textAlign: 'center',
                padding: '8px 0',
              }}
            >
              <span
                className="title-lg"
                style={{
                  color: line.color,
                  fontWeight: i >= 4 ? 800 : 600,
                  letterSpacing: '0.04em',
                  textShadow: i >= 4 ? `0 0 40px ${line.color}40` : 'none',
                  fontSize: i === 5 ? '3rem' : undefined,
                }}
              >
                {line.text}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
