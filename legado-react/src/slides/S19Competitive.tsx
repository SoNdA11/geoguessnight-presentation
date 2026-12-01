import { Reveal } from '../engine/Presentation';

export const reveals = 4;

const competitiveItems = [
  { icon: '🏆', label: 'Jogadores', desc: 'Profissionais ranqueados no mundo todo' },
  { icon: '⚔️', label: 'Torneios', desc: 'Copas, ligas e campeonatos oficiais' },
  { icon: '🥊', label: 'Confrontos', desc: '1v1, duelos ao vivo, batalhas de ranking' },
  { icon: '📊', label: 'Rankings', desc: 'Sistemas de elo, progressão, estatísticas' },
  { icon: '📺', label: 'Transmissões', desc: 'Lives, casting, análises pós-jogo' },
  { icon: '👥', label: 'Plateias', desc: 'Comunidades engajadas, eventos presenciais' },
];

export default function S19Competitive({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col gap-lg" style={{ width: '100%', maxWidth: 1100, zIndex: 1 }}>
        <div className="flex flex-col gap-md" style={{ alignItems: 'center' }}>
          <Reveal at={1} animation="scale">
            <h2 className="title-xl center">
              VOCÊ ACHAVA QUE ERA APENAS{' '}
              <span className="blue">UM JOGO?</span>
            </h2>
          </Reveal>

          <Reveal at={2} animation="fade">
            <h2 className="title-lg center green" style={{ marginTop: 4 }}>
              EXISTE UM CENÁRIO COMPETITIVO.
            </h2>
          </Reveal>
        </div>

        <Reveal at={3} animation="left">
          <div className="flex gap-md" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {competitiveItems.map((item, i) => (
              <Reveal key={i} at={3 + i} animation="scale" delay={i * 60}>
                <div
                  style={{
                    background: 'rgba(0,255,136,0.05)',
                    border: '2px solid rgba(0,255,136,0.2)',
                    borderRadius: 14,
                    padding: '20px 24px',
                    textAlign: 'center',
                    minWidth: 150,
                    maxWidth: 170,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: '2.2rem' }}>{item.icon}</span>
                  <span className="title-sm green" style={{ fontWeight: 700 }}>{item.label}</span>
                  <span className="body-md dim" style={{ fontSize: '0.75rem', lineHeight: 1.3 }}>{item.desc}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
