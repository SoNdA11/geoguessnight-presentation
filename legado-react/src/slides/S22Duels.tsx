import { Reveal } from '../engine/Presentation';

export const reveals = 5;

export default function S22Duels({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-red" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            <span className="red">DUELOS</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <p className="title-lg center dim" style={{ marginTop: -12 }}>
            DOIS JOGADORES. O MESMO MUNDO. UMA DECISÃO.
          </p>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="comparison" style={{ marginTop: 16 }}>
            {/* Jogador A */}
            <div className="card" style={{ textAlign: 'center', padding: '28px 24px' }}>
              <div className="title-md blue" style={{ fontWeight: 700, marginBottom: 16 }}>
                🎮 JOGADOR A
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span className="body-md dim" style={{ minWidth: 40 }}>HP</span>
                <div style={{ flex: 1, height: 20, background: 'rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: revealIndex >= 4 ? '45%' : '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #FF3333, #3B82F6)',
                      borderRadius: 10,
                      transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </div>
                <span className="body-md green">{revealIndex >= 4 ? '45' : '100'}%</span>
              </div>
              <div className="body-md dim" style={{ fontSize: '0.9rem' }}>
                Acertou a Croácia em {revealIndex >= 4 ? '4,872 km de erro' : '12 km de erro'}
              </div>
            </div>

            {/* VS Divider */}
            <div className="vs-divider" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
              <div className="flex flex-col" style={{ alignItems: 'center' }}>
                <span style={{ fontSize: '3rem', fontWeight: 800, color: '#FF3333', textShadow: '0 0 30px rgba(255,51,51,0.5)' }}>
                  VS
                </span>
              </div>
            </div>

            {/* Jogador B */}
            <div className="card" style={{ textAlign: 'center', padding: '28px 24px' }}>
              <div className="title-md" style={{ color: '#00FF88', fontWeight: 700, marginBottom: 16 }}>
                🎮 JOGADOR B
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span className="body-md dim" style={{ minWidth: 40 }}>HP</span>
                <div style={{ flex: 1, height: 20, background: 'rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: revealIndex >= 4 ? '92%' : '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #00FF88, #06B6D4)',
                      borderRadius: 10,
                      transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </div>
                <span className="body-md green">{revealIndex >= 4 ? '92' : '100'}%</span>
              </div>
              <div className="body-md dim" style={{ fontSize: '0.9rem' }}>
                Acertou a Croácia em {revealIndex >= 4 ? '58 km de erro' : '12 km de erro'}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={5} animation="fade">
          <div className="card" style={{ marginTop: 8, padding: '20px 32px', textAlign: 'center' }}>
            <p className="body-lg" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.7)' }}>
              "Quanto pior sua localização comparada ao adversário, maior pode ser o prejuízo."
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
