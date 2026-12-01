import { Reveal } from '../engine/Presentation';

export const reveals = 2;

export default function S02Where({ revealIndex }: { revealIndex: number; isActive: boolean }) {
  return (
    <div className="slide active bg-gradient-blue" style={{ position: 'relative' }}>
      <div className="flex flex-col flex-center gap-xl" style={{ width: '100%', zIndex: 1 }}>
        <Reveal at={1} animation="scale">
          <h1 className="title-xl center">ONDE ESTAMOS?</h1>
        </Reveal>

        <Reveal at={2} animation="fade">
          <div style={{ width: 700, maxWidth: '90%' }}>
            <div className="illust-road" style={{ height: 320, position: 'relative', overflow: 'hidden' }}>
              {/* Sky gradient is built-in */}
              {/* Trees on left */}
              <div style={{ position: 'absolute', left: 60, bottom: 80, width: 40, height: 80, background: '#2d5a2d', borderRadius: '50% 50% 4px 4px' }} />
              <div style={{ position: 'absolute', left: 30, bottom: 70, width: 50, height: 90, background: '#1a4a1a', borderRadius: '50% 50% 4px 4px' }} />
              {/* Buildings on right */}
              <div style={{ position: 'absolute', right: 80, bottom: 80, width: 60, height: 110, background: '#3a3a4a', borderRadius: '4px 4px 0 0' }} />
              <div style={{ position: 'absolute', right: 50, bottom: 80, width: 45, height: 70, background: '#4a4a5a', borderRadius: '4px 4px 0 0' }} />
              {/* Windows on buildings */}
              <div style={{ position: 'absolute', right: 95, bottom: 130, width: 8, height: 8, background: '#FFD700', borderRadius: 2 }} />
              <div style={{ position: 'absolute', right: 110, bottom: 150, width: 8, height: 8, background: '#FFD700', borderRadius: 2 }} />
              <div style={{ position: 'absolute', right: 95, bottom: 150, width: 8, height: 8, background: '#FFD700', borderRadius: 2 }} />
              {/* Road signs */}
              <div style={{ position: 'absolute', left: '55%', bottom: 100, width: 4, height: 50, background: '#888' }} />
              <div style={{ position: 'absolute', left: '55%', bottom: 140, width: 30, height: 20, background: '#228B22', borderRadius: 3, border: '2px solid #fff' }} />
              {/* Ground details */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(180deg, #4a6a4a 0%, #3a5a3a 100%)' }} />
              {/* Road */}
              <div style={{ position: 'absolute', bottom: 0, left: '35%', right: '35%', height: 80, background: '#555' }} />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
