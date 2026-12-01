import { Reveal } from '../engine/Presentation';

export const reveals = 6;

const countries = [
  { flag: '🇪🇸', name: 'Espanha', lang: 'Castellano' },
  { flag: '🇲🇽', name: 'México', lang: 'Español mexicano' },
  { flag: '🇦🇷', name: 'Argentina', lang: 'Español rioplatense' },
  { flag: '🇨🇴', name: 'Colômbia', lang: 'Español colombiano' },
  { flag: '🇨🇱', name: 'Chile', lang: 'Español chileno' },
];

const proObservations = [
  { icon: '🔎', label: 'Palavras específicas', desc: 'Coche vs carro vs auto' },
  { icon: '✏️', label: 'Ortografia', desc: 'Coche vs carreta' },
  { icon: '📏', label: 'Abreviações', desc: 'Sl./Srl./Ltda.' },
  { icon: '🗣️', label: 'Vocabulário regional', desc: 'Che vs wey vs po' },
];

export default function S11Language({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="fade">
            <span className="badge badge-blue">PISTA 07</span>
          </Reveal>

          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              "É ESPANHOL" NÃO É{' '}
              <span className="red">UMA RESPOSTA.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal at={2} animation="left">
          <div className="comparison" style={{ alignItems: 'stretch' }}>
            <div className="flex flex-col gap-sm" style={{ flex: 1 }}>
              <span className="title-sm center dim">5 PAÍSES. 1 IDIOMA.</span>
              {countries.map((c, i) => (
                <div key={i} className="clue-item" style={{ borderBottom: i === countries.length - 1 ? 'none' : undefined }}>
                  <div className="clue-icon" style={{ fontSize: '1.3rem' }}>{c.flag}</div>
                  <div className="flex flex-col">
                    <span className="clue-text" style={{ fontWeight: 600 }}>{c.name}</span>
                    <span className="body-md dim" style={{ fontSize: '0.8rem' }}>{c.lang}</span>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="vs-divider"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 16px' }}
            >
              <span className="title-lg dim" style={{ fontSize: '2rem' }}>≠</span>
            </div>

            <div className="flex flex-col gap-sm" style={{ flex: 1 }}>
              <span className="title-sm center green">O QUE OS PROS OBSERVAM:</span>
              {proObservations.map((o, i) => (
                <div key={i} className="clue-item" style={{ borderBottom: i === proObservations.length - 1 ? 'none' : undefined }}>
                  <div className="clue-icon">{o.icon}</div>
                  <div className="flex flex-col">
                    <span className="clue-text" style={{ fontWeight: 600 }}>{o.label}</span>
                    <span className="body-md dim" style={{ fontSize: '0.8rem' }}>{o.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal at={5} animation="zoom">
          <div
            className="card-glow"
            style={{
              textAlign: 'center',
              padding: '20px 32px',
            }}
          >
            <p className="title-md green" style={{ fontStyle: 'italic' }}>
              "O idioma pode encontrar uma região.<br />
              Uma palavra pode encontrar um país."
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
