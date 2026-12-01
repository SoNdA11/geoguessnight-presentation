import { Reveal } from '../engine/Presentation';

export const reveals = 8;

export default function S29QRCode({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1000, zIndex: 1, alignItems: 'center' }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            📱 ENTRE NO{' '}
            <span className="green">JOGO</span>
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div
            className="qr-box animate-glow"
            style={{
              width: 240,
              height: 240,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#FFFFFF',
              borderRadius: 20,
              boxShadow: '0 0 60px rgba(0,255,136,0.3)',
            }}
          >
            <div
              className="qr-inner"
              style={{
                width: '100%',
                height: '100%',
                border: '3px solid #0A0E1A',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <span style={{ fontSize: '2.2rem' }}>📱</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#0A0E1A',
                  letterSpacing: '0.08em',
                }}
              >
                QR CODE
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="coord-display" style={{ fontSize: '1.2rem', padding: '10px 24px' }}>
            night-slides.onrender.com
          </div>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="player-count">
            <div className="pulse-dot" />
            <span>0 jogadores conectados</span>
          </div>
        </Reveal>

        <Reveal at={4} animation="fade">
          <div className="card" style={{ padding: '24px 40px', maxWidth: 600, width: '100%' }}>
            <div className="flex flex-col gap-sm">
              {[
                { num: '1', text: 'Escaneie o QR Code' },
                { num: '2', text: 'Digite seu nome' },
                { num: '3', text: 'Entre na sala' },
                { num: '4', text: 'Observe a televisão' },
                { num: '5', text: 'Responda pelo celular' },
              ].map((step, i) => (
                <Reveal key={i} at={4 + i} animation="right" delay={i * 80}>
                  <div className="clue-item" style={{ borderBottom: i === 4 ? 'none' : undefined }}>
                    <div
                      className="clue-icon"
                      style={{
                        background: 'rgba(0,255,136,0.12)',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: '#00FF88',
                        fontSize: '1.1rem',
                      }}
                    >
                      {step.num}
                    </div>
                    <span className="clue-text">{step.text}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
