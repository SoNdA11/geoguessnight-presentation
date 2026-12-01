import { Reveal } from '../engine/Presentation';

export const reveals = 4;

const topPlayers = [
  { name: 'Radu C', flag: '🇺🇸', rank: '#1', note: 'Campeão 2025' },
  { name: 'Blinky', flag: '🇫🇷', rank: '#2', note: 'Campeão 2024' },
  { name: 'Debre', flag: '🇭🇺', rank: '#3', note: 'Finalista 2025' },
  { name: 'MK', flag: '🇺🇸', rank: '#4', note: 'WL Americas 1º' },
  { name: 'Shiina', flag: '🇯🇵', rank: '#9', note: 'WL APAC 1º' },
  { name: 'Clement', flag: '🇩🇰', rank: 'WC', note: 'Wildcard' },
];

export default function S25Championship({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h2 className="title-xl center">
            OS <span className="green">MELHORES</span> DO MUNDO
          </h2>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div className="flex gap-md" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {topPlayers.map((p, i) => (
              <div
                key={i}
                className="card"
                style={{
                  padding: '16px 20px',
                  textAlign: 'center',
                  minWidth: 150,
                  border: i < 3 ? '1px solid rgba(0,255,136,0.2)' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: 4 }}>{p.flag}</div>
                <div className="title-sm" style={{ fontWeight: 700 }}>{p.name}</div>
                <div className="mono" style={{ fontSize: '0.85rem', marginTop: 4 }}>{p.rank}</div>
                <div className="body-md" style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: 2 }}>{p.note}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal at={3} animation="fade">
          <div className="card" style={{ padding: '20px 32px', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
            <p className="body-lg" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <strong className="green">24 jogadores</strong> de todo o mundo competem em Berlim.
              <br />
              Group Stage → Playoffs → Grand Final
            </p>
          </div>
        </Reveal>

        <Reveal at={4} animation="fade">
          <p className="title-md center green" style={{ marginTop: 4 }}>
            UMA COROA. UM CAMPEÃO.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
