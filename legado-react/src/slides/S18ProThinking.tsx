import { Reveal } from '../engine/Presentation';

export const reveals = 7;

const steps = [
  { icon: '👁️', label: 'OBSERVAÇÃO', desc: 'Olhar tudo. Sem exceção.' },
  { icon: '💭', label: 'HIPÓTESE', desc: 'Formular uma teoria inicial.' },
  { icon: '🗑️', label: 'ELIMINAÇÃO', desc: 'Descartar o impossível.' },
  { icon: '✅', label: 'CONFIRMAÇÃO', desc: 'Buscar evidências que confirmem.' },
  { icon: '🎯', label: 'DECISÃO', desc: 'Pin point. Confiança.' },
];

export default function S18ProThinking({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              COMO UM{' '}
              <span className="green">PROFISSIONAL</span>{' '}
              PENSA
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="fade">
          <div
            className="card"
            style={{
              padding: '28px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0,
              flexWrap: 'wrap',
            }}
          >
            {steps.map((step, i) => (
              <Reveal key={i} at={2 + i} animation="scale" delay={i * 120}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      padding: '12px 16px',
                      minWidth: 120,
                    }}
                  >
                    <span style={{ fontSize: '2rem' }}>{step.icon}</span>
                    <span
                      className="title-sm green"
                      style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em' }}
                    >
                      {step.label}
                    </span>
                    <span className="body-md dim" style={{ fontSize: '0.7rem', textAlign: 'center' }}>
                      {step.desc}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <Reveal at={3 + i} animation="right">
                      <span
                        style={{
                          color: 'var(--green)',
                          fontSize: '1.8rem',
                          fontWeight: 700,
                          opacity: revealIndex >= 3 + i ? 1 : 0,
                          transition: 'opacity 0.3s ease',
                          padding: '0 4px',
                        }}
                      >
                        →
                      </span>
                    </Reveal>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal at={7} animation="zoom">
          <div
            className="card-glow"
            style={{
              textAlign: 'center',
              padding: '20px 32px',
              borderColor: 'rgba(0,255,136,0.3)',
            }}
          >
            <p className="title-lg green" style={{ letterSpacing: '0.04em' }}>
              GEOGUESSR NÃO É APENAS MEMÓRIA.<br />
              É <span style={{ fontWeight: 700, fontSize: '1.3rem' }}>RECONHECIMENTO DE PADRÕES.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
