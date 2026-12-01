import { Reveal } from '../engine/Presentation';

export const reveals = 4;

export default function S23SpeedVsPrecision({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            VELOCIDADE VS{' '}
            <span className="green">PRECISÃO</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div className="comparison" style={{ marginTop: 16 }}>
            {/* Jogador A */}
            <div className="card-red" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="title-md red" style={{ fontWeight: 700, marginBottom: 16 }}>
                JOGADOR A
              </div>
              <div style={{ fontSize: '5rem', lineHeight: 1, marginBottom: 16 }}>⏱️</div>
              <div className="title-lg red" style={{ fontWeight: 800 }}>
                2 SEGUNDOS
              </div>
              <div style={{ fontSize: '3rem', marginTop: 8 }}>❌</div>
              <div className="body-md dim" style={{ marginTop: 12, fontSize: '0.9rem' }}>
                Clicou rápido. Errou longe.
              </div>
            </div>

            {/* VS Divider */}
            <div className="vs-divider" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, color: '#FF3333', textShadow: '0 0 30px rgba(255,51,51,0.5)' }}>
                VS
              </span>
            </div>

            {/* Jogador B */}
            <div className="card-glow" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="title-md green" style={{ fontWeight: 700, marginBottom: 16 }}>
                JOGADOR B
              </div>
              <div style={{ fontSize: '5rem', lineHeight: 1, marginBottom: 16 }}>🎯</div>
              <div className="title-lg green" style={{ fontWeight: 800 }}>
                25 SEGUNDOS
              </div>
              <div style={{ fontSize: '3rem', marginTop: 8 }}>✅</div>
              <div className="body-md dim" style={{ marginTop: 12, fontSize: '0.9rem' }}>
                Analisou. Observou. Acertou.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={3} animation="fade">
          <p className="title-lg center dim" style={{ marginTop: 8 }}>
            QUANDO VOCÊ DEVE PARAR DE PROCURAR?
          </p>
        </Reveal>

        <Reveal at={4} animation="fade">
          <div className="card" style={{ padding: '20px 32px', textAlign: 'center' }}>
            <p className="body-lg" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.7)' }}>
              "Profissionais não apenas sabem onde procurar. Eles sabem quando decidir."
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
