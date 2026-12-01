import { Reveal } from '../engine/Presentation';

export const reveals = 5;

const codeTypes = [
  { icon: '🌐', label: 'Domínios web', desc: '.br, .de, .jp, .co.uk', color: '#3B82F6' },
  { icon: '📞', label: 'Telefones', desc: '+55, +49, +81, +61', color: '#00FF88' },
  { icon: '📮', label: 'Códigos postais', desc: 'CEP, ZIP, PLZ', color: '#F59E0B' },
  { icon: '📍', label: 'Formatos de endereço', desc: 'Ordem, separadores', color: '#F97316' },
  { icon: '🛣️', label: 'Placas de rota', desc: 'A1, E40, I-95, NH44', color: '#06B6D4' },
];

export default function S16Codes({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 12</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              ÀS VEZES A RESPOSTA ESTÁ{' '}
              <span className="green">ESCRITA NA SUA FRENTE.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="flex gap-md" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {codeTypes.map((c, i) => (
              <Reveal key={i} at={2 + i} animation="scale" delay={i * 80}>
                <div
                  style={{
                    background: `${c.color}08`,
                    border: `2px solid ${c.color}30`,
                    borderRadius: 12,
                    padding: '16px 20px',
                    textAlign: 'center',
                    minWidth: 150,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                  <span className="title-sm" style={{ color: c.color, fontSize: '0.9rem' }}>{c.label}</span>
                  <span className="mono dim" style={{ fontSize: '0.75rem' }}>{c.desc}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal at={4} animation="zoom">
          <div className="card-glow" style={{ textAlign: 'center', padding: '24px 32px' }}>
            <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
              <div className="flow-row" style={{ justifyContent: 'center', alignItems: 'center', gap: 12 }}>
                <span className="mono title-md" style={{ letterSpacing: '0.05em' }}>
                  www.exemplo.<span className="dim">__</span>
                </span>
                <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>→</span>
                <span className="mono title-lg green" style={{ fontWeight: 700 }}>.BR</span>
                <span className="flow-arrow" style={{ color: 'var(--green)', fontSize: '1.5rem' }}>→</span>
                <span className="title-lg" style={{ fontSize: '2rem' }}>💥</span>
                <span className="title-lg green" style={{ fontWeight: 700 }}>BRASIL</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
