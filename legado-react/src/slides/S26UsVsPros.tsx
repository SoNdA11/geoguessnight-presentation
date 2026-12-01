import { Reveal } from '../engine/Presentation';

export const reveals = 6;

export default function S26UsVsPros({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            <span className="red">NÓS</span> VS{' '}
            <span className="green">PROFISSIONAIS</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div className="comparison" style={{ marginTop: 12 }}>
            {/* Left - Us */}
            <div className="card-red" style={{ padding: '28px 28px' }}>
              <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
                <h2 className="title-md red" style={{ fontWeight: 700 }}>😂 NÓS</h2>
                <div
                  style={{
                    width: '100%',
                    padding: '24px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 12,
                    textAlign: 'center',
                    minHeight: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div>
                    <p className="title-md" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
                      "Tem uma palmeira."
                    </p>
                    <div style={{ fontSize: '3rem' }}>🇧🇷</div>
                    <p className="body-md dim" style={{ marginTop: 8, fontSize: '0.9rem' }}>
                      Brasil?
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* VS Divider */}
            <div className="vs-divider" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, color: '#FF3333', textShadow: '0 0 30px rgba(255,51,51,0.5)' }}>
                VS
              </span>
            </div>

            {/* Right - Pro */}
            <div className="card-glow" style={{ padding: '28px 28px' }}>
              <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
                <h2 className="title-md green" style={{ fontWeight: 700 }}>🧠 PROFISSIONAL</h2>
                <div
                  style={{
                    width: '100%',
                    padding: '24px',
                    background: 'rgba(0,255,136,0.03)',
                    borderRadius: 12,
                    minHeight: 120,
                  }}
                >
                  <div className="flex flex-col gap-sm">
                    <Reveal at={3} animation="right">
                      <div className="clue-item" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <div className="clue-icon">🌴</div>
                        <span className="clue-text">Vegetação tropical</span>
                      </div>
                    </Reveal>
                    <Reveal at={4} animation="right">
                      <div className="clue-item" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <div className="clue-icon">🚘</div>
                        <span className="clue-text">Direção pela direita</span>
                      </div>
                    </Reveal>
                    <Reveal at={5} animation="right">
                      <div className="clue-item" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <div className="clue-icon">🛣️</div>
                        <span className="clue-text">Estrada de terra vermelha</span>
                      </div>
                    </Reveal>
                    <Reveal at={6} animation="right">
                      <div className="clue-item">
                        <div className="clue-icon">🚗</div>
                        <span className="clue-text">Placa amarela com meta</span>
                      </div>
                    </Reveal>
                  </div>
                  <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <div style={{ fontSize: '2.5rem' }}>🇬🇹</div>
                    <p className="body-md green" style={{ marginTop: 4, fontSize: '0.95rem' }}>
                      Guatemala?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={6} animation="fade">
          <p className="title-lg center green" style={{ marginTop: 4 }}>
            ELES NÃO ADIVINHAM O MUNDO. ELES ELIMINAM O MUNDO.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
