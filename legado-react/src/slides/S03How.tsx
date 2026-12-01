import { Reveal } from '../engine/Presentation';

export const reveals = 4;

const funnelSteps = [
  { emoji: '🌎', label: 'MUNDO', size: '4.5rem' },
  { emoji: '🌍', label: 'CONTINENTE', size: '3.5rem' },
  { emoji: '🗺️', label: 'REGIÃO', size: '2.8rem' },
  { emoji: '🏳️', label: 'PAÍS', size: '2.2rem' },
  { emoji: '📍', label: 'CIDADE', size: '1.8rem' },
];

export default function S03How({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-green" style={{ position: 'relative' }}>
      <div className="flex flex-col flex-center gap-lg" style={{ zIndex: 1, textAlign: 'center', maxWidth: 900 }}>
        <Reveal at={1} animation="fade">
          <div className="flex flex-col gap-md">
            <h2 className="title-lg">
              UM JOGADOR PROFISSIONAL PODE OLHAR PARA ISSO...
            </h2>
            <h2 className="title-lg green">
              ...E COMEÇAR A ELIMINAR O MUNDO.
            </h2>
          </div>
        </Reveal>

        <Reveal at={2} animation="slide-up" delay={0}>
          <div className="flex flex-col" style={{ alignItems: 'center', gap: 4 }}>
            <div className="flow-row">
              <span style={{ fontSize: funnelSteps[0].size }}>{funnelSteps[0].emoji}</span>
              <span className="title-md">{funnelSteps[0].label}</span>
            </div>
            <span className="flow-arrow visible" style={{ fontSize: '1.5rem', transform: 'rotate(90deg)' }}>→</span>
          </div>
        </Reveal>

        <Reveal at={3} animation="slide-up" delay={0}>
          <div className="flex flex-col" style={{ alignItems: 'center', gap: 4 }}>
            <div className="flow-row">
              <span style={{ fontSize: funnelSteps[1].size }}>{funnelSteps[1].emoji}</span>
              <span className="title-md" style={{ color: 'var(--cyan)' }}>{funnelSteps[1].label}</span>
            </div>
            <span className="flow-arrow visible" style={{ fontSize: '1.5rem', transform: 'rotate(90deg)' }}>→</span>
            <div className="flow-row">
              <span style={{ fontSize: funnelSteps[2].size }}>{funnelSteps[2].emoji}</span>
              <span className="title-md" style={{ color: 'var(--blue)' }}>{funnelSteps[2].label}</span>
            </div>
          </div>
        </Reveal>

        <Reveal at={4} animation="zoom" delay={0}>
          <div className="flex flex-col" style={{ alignItems: 'center', gap: 4 }}>
            <div className="flow-row">
              <span style={{ fontSize: funnelSteps[3].size }}>{funnelSteps[3].emoji}</span>
              <span className="title-md orange">{funnelSteps[3].label}</span>
            </div>
            <span className="flow-arrow visible" style={{ fontSize: '1.5rem', transform: 'rotate(90deg)' }}>→</span>
            <div className="flow-row">
              <span style={{ fontSize: funnelSteps[4].size }}>{funnelSteps[4].emoji}</span>
              <span className="title-md green">{funnelSteps[4].label}</span>
            </div>
          </div>
          <p className="body-lg" style={{ marginTop: 20 }}>
            Dois pixels. Uma placa. Um poste. <span className="green">Uma resposta.</span>
          </p>
        </Reveal>
      </div>
    </div>
  );
}
