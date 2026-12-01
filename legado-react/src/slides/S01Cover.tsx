import { Reveal } from '../engine/Presentation';

export const reveals = 3;

export default function S01Cover({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div
        className="glow-circle"
        style={{
          width: 600,
          height: 600,
          background: 'rgba(0,255,136,0.06)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="flex flex-col flex-center gap-lg" style={{ zIndex: 1, textAlign: 'center' }}>
        <Reveal at={1} animation="scale">
          <h1 className="title-xl" style={{ marginBottom: 0 }}>
            🌎{' '}
            <span className="green">GEOGUESSNIGHT</span>
          </h1>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
            <p className="subtitle">Você realmente conhece o mundo?</p>
            <p className="mono" style={{ fontSize: '1.2rem', letterSpacing: '0.06em' }}>
              Observe. Pense. Arrisque.
            </p>
          </div>
        </Reveal>

        <Reveal at={3} animation="slide-up">
          <div className="flex gap-md" style={{ marginTop: 20 }}>
            <span className="badge badge-green">15 ROUNDS</span>
            <span className="badge badge-green">45 SEGUNDOS</span>
            <span className="badge badge-green">1 CAMPEÃO</span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
