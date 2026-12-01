import { Reveal } from '../engine/Presentation';

export const reveals = 6;

export default function S31Countdown({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative', background: '#060A14' }}>
      {/* Atmospheric dark background with subtle green glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: revealIndex >= 4
            ? 'radial-gradient(ellipse at 50% 50%, rgba(0,255,136,0.06) 0%, #060A14 60%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(10,14,26,0.9) 0%, #060A14 70%)',
          transition: 'background 1s ease',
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
        {/* Numbers 3, 2, 1 */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <Reveal at={1} animation="scale">
            <span className="countdown-num" style={{ fontSize: '10rem', color: '#FF3333' }}>
              3
            </span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <span className="countdown-num" style={{ fontSize: '10rem', color: '#F59E0B' }}>
              2
            </span>
          </Reveal>

          <Reveal at={3} animation="scale">
            <span className="countdown-num" style={{ fontSize: '10rem', color: '#00FF88' }}>
              1
            </span>
          </Reveal>
        </div>

        {/* GEOGUESSNIGHT title */}
        <Reveal at={4} animation="zoom">
          <h1
            className="title-xl center"
            style={{
              fontSize: '5.5rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#00FF88',
              textShadow: '0 0 60px rgba(0,255,136,0.5), 0 0 120px rgba(0,255,136,0.2)',
              lineHeight: 1.1,
              marginTop: 16,
            }}
          >
            🌎 GEOGUESSNIGHT
          </h1>
        </Reveal>

        {/* Final line */}
        <Reveal at={5} animation="fade">
          <p
            className="title-md center"
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontWeight: 600,
              letterSpacing: '0.06em',
              marginTop: 8,
            }}
          >
            O JOGO COMEÇA AGORA.
          </p>
        </Reveal>

        {/* Dramatic bottom glow line */}
        <Reveal at={6} animation="fade">
          <div
            style={{
              width: 300,
              height: 3,
              background: 'linear-gradient(90deg, transparent, #00FF88, transparent)',
              borderRadius: 2,
              marginTop: 16,
              boxShadow: '0 0 20px rgba(0,255,136,0.4)',
            }}
          />
        </Reveal>
      </div>
    </div>
  );
}
