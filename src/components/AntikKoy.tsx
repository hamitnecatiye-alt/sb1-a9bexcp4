import { useBuildings } from '@/hooks/useBuildings';
import { useTopics } from '@/hooks/useTopics';
import { AntikYapi } from './AntikYapi';
import { FocusTimer } from './FocusTimer';

function SkyElement() {
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour >= 18;

  return (
    <>
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          {isNight ? (
            <>
              <stop offset="0%" stopColor="#1c1c2e" />
              <stop offset="100%" stopColor="#2a2a3e" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#e8dcc8" />
              <stop offset="100%" stopColor="#f5f0e1" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="500" height="300" fill="url(#skyGrad)" />

      {isNight ? (
        <>
          <circle cx="400" cy="36" r="18" fill="none" stroke="#c9b88a" strokeWidth="1.5" />
          <circle cx="408" cy="32" r="15" fill="#1c1c2e" />
          {[
            { x: 50, y: 24 }, { x: 125, y: 45 }, { x: 225, y: 15 },
            { x: 300, y: 54 }, { x: 375, y: 24 }, { x: 450, y: 60 },
            { x: 75, y: 66 }, { x: 275, y: 30 },
          ].map((star, i) => (
            <circle key={i} cx={star.x} cy={star.y} r="1" fill="#c9b88a" opacity={0.5 + (i % 3) * 0.2} />
          ))}
        </>
      ) : (
        <>
          <circle cx="400" cy="45" r="16" fill="none" stroke="#b59e6b" strokeWidth="1.5" />
          <circle cx="400" cy="45" r="12" fill="none" stroke="#c9b88a" strokeWidth="0.8" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const cx = 400;
            const cy = 45;
            const r2 = 24;
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(angle) * r2}
                y2={cy + Math.sin(angle) * r2}
                stroke="#b59e6b"
                strokeWidth="0.8"
                opacity="0.6"
              />
            );
          })}
        </>
      )}
    </>
  );
}

function GroundElement() {
  return (
    <>
      <path
        d="M 0 165 Q 75 135 150 150 Q 250 120 350 144 Q 425 126 500 150 L 500 300 L 0 300 Z"
        fill="none"
        stroke="#909090"
        strokeWidth="0.8"
        strokeDasharray="4 3"
      />
      <line x1="0" y1="195" x2="500" y2="195" stroke="#484848" strokeWidth="1.2" />
      {[
        { x: 25, y: 195 }, { x: 100, y: 192 }, { x: 200, y: 195 },
        { x: 300, y: 192 }, { x: 400, y: 195 }, { x: 475, y: 192 },
      ].map((tuft, i) => (
        <g key={i}>
          <line x1={tuft.x - 3} y1={tuft.y} x2={tuft.x - 5} y2={tuft.y - 6} stroke="#484848" strokeWidth="0.6" />
          <line x1={tuft.x} y1={tuft.y} x2={tuft.x} y2={tuft.y - 8} stroke="#484848" strokeWidth="0.6" />
          <line x1={tuft.x + 3} y1={tuft.y} x2={tuft.x + 5} y2={tuft.y - 5} stroke="#484848" strokeWidth="0.6" />
        </g>
      ))}
    </>
  );
}

export function AntikKoy() {
  const { data: buildings = [], isLoading: buildingsLoading } = useBuildings();
  const { data: topics = [], isLoading: topicsLoading } = useTopics();

  if (buildingsLoading || topicsLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ink-700" />
      </div>
    );
  }

  const topicMap = new Map(topics.map((t) => [t.id, t]));

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-xl font-sketch text-ink-700 mb-3 tracking-wide">Antik Koy</h2>

      <div className="w-full max-w-lg relative">
        <div className="absolute top-2 right-2 z-10">
          <FocusTimer />
        </div>

        <svg
          viewBox="0 0 500 300"
          className="w-full border-2 border-ink-200 rounded-lg"
          style={{ backgroundColor: '#faf8f0' }}
        >
          <SkyElement />
          <GroundElement />

          {buildings.length === 0 ? (
            <text x="250" y="150" textAnchor="middle" fill="#909090" fontSize="14" fontFamily="Georgia, serif">
              Konu ekleyerek insaat baslat...
            </text>
          ) : (
            buildings.map((building) => {
              const topic = topicMap.get(building.topicId);
              if (!topic) return null;
              return (
                <AntikYapi
                  key={building.id}
                  buildingType={building.buildingType}
                  evolutionStage={building.evolutionStage}
                  isFaded={building.isFaded}
                  x={building.positionX * 4.5}
                  y={building.positionY * 2.5 + 20}
                  label={topic.title}
                />
              );
            })
          )}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-ink-400 font-sketch">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-ink-500 inline-block" /> Evrim dolu
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full border border-ink-400 inline-block" /> Evrim bos
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-ink-200 inline-block opacity-30" /> Soluk
        </span>
      </div>
    </div>
  );
}
