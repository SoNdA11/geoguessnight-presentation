import { Reveal } from '../engine/Presentation';

export const reveals = 5;

export default function S07Traffic({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-red" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-green">PISTA 03</span>
          </Reveal>

          <Reveal at={2} animation="scale">
            <h2 className="title-xl center">
              ANTES DE OLHAR O PAÍS,{' '}
              <span className="green">OLHE OS CARROS.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={3} animation="fade">
          <div className="comparison" style={{ marginTop: 20 }}>
            {/* Left - Drive Right */}
            <div className="card-glow" style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>🚗</div>
              <h3 className="title-lg green" style={{ marginBottom: 12 }}>
                Dirige pela <span className="green">direita</span>
              </h3>
              <div className="separator" style={{ margin: '0 auto 16px' }} />
              <div className="flex flex-col gap-sm" style={{ alignItems: 'center' }}>
                <span className="badge badge-green">América</span>
                <span className="badge badge-green">Europa continental</span>
                <span className="badge badge-green">Ásia (maioria)</span>
              </div>
            </div>

            {/* VS */}
            <div className="vs-divider" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 2 }}>
              VS
            </div>

            {/* Right - Drive Left */}
            <div className="card-glow" style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: '4rem', marginBottom: 16, transform: 'scaleX(-1)' }}>🚗</div>
              <h3 className="title-lg cyan" style={{ marginBottom: 12 }}>
                Dirige pela <span className="cyan">esquerda</span>
              </h3>
              <div className="separator" style={{ margin: '0 auto 16px', background: 'linear-gradient(90deg, var(--cyan), transparent)' }} />
              <div className="flex flex-col gap-sm" style={{ alignItems: 'center' }}>
                <span className="badge badge-blue">Reino Unido</span>
                <span className="badge badge-blue">Japão</span>
                <span className="badge badge-blue">Austrália</span>
                <span className="badge badge-blue">Índia</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal at={4} animation="fade">
          <div className="card" style={{ width: '100%', textAlign: 'center', padding: 16 }}>
            <p className="body-lg dim" style={{ fontSize: '1rem' }}>
              🔍 <span className="orange">Dica:</span> Olhe qual lado os carros estacionados estão virados
            </p>
          </div>
        </Reveal>

        <Reveal at={5} animation="zoom">
          <p className="title-md center green" style={{ marginTop: 10 }}>
            UMA OBSERVAÇÃO PODE ELIMINAR DEZENAS DE PAÍSES.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
