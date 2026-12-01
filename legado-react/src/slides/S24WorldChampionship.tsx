import { Reveal } from '../engine/Presentation';

export const reveals = 5;

export default function S24WorldChampionship({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            ENQUANTO NÓS{' '}
            <span className="blue">APRENDEMOS...</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <h2 className="title-lg center" style={{ color: 'rgba(255,255,255,0.8)' }}>
            OS MELHORES JOGADORES DO MUNDO{' '}
            <span className="green">ESTÃO COMPETINDO.</span>
          </h2>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="card" style={{ padding: '28px 36px', maxWidth: 900, margin: '0 auto' }}>
            <div className="flex flex-col gap-md" style={{ textAlign: 'left' }}>
              <div className="flex flex-col gap-sm">
                <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>CAMPEONATO MUNDIAL 2026</span>
                <p className="body-lg" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  <strong className="green">2–5 de Setembro de 2026</strong> — Tempodrom, Berlim, Alemanha
                </p>
                <p className="body-md" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  24 jogadores. 4 dias. 1 campeão.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 16 }}>
                <p className="body-md" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Campeão atual: <strong className="green">Radu C</strong> 🇺🇸 — derrotou Debre 🇭🇺 na final de 2025 em Copenhagen
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={4} animation="left">
          <div className="flex gap-md" style={{ justifyContent: 'center', marginTop: 8 }}>
            {['World League', 'Play-in', 'Wildcards', 'Finals'].map((round, i) => (
              <div key={i} className="flex items-center" style={{ gap: i < 3 ? 0 : undefined }}>
                <div
                  className={i === 3 ? 'card-glow' : 'card'}
                  style={{
                    padding: '14px 24px',
                    textAlign: 'center',
                    minWidth: 150,
                    border: i === 3 ? '2px solid rgba(0,255,136,0.4)' : undefined,
                    background: i === 3 ? 'rgba(0,255,136,0.08)' : undefined,
                  }}
                >
                  <div
                    className="title-sm"
                    style={{
                      color: i === 3 ? '#00FF88' : '#3B82F6',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {round}
                  </div>
                </div>
                {i < 3 && (
                  <span className="title-md" style={{ color: '#3B82F6', margin: '0 8px', opacity: 0.5 }}>→</span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={5} animation="fade">
          <p className="title-md center" style={{ marginTop: 4, color: 'rgba(255,255,255,0.5)' }}>
            3 REGIÕES • AMERICAS • EMEA • APAC
          </p>
        </Reveal>
      </div>
    </div>
  );
}
