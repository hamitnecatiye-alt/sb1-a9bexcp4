import type { BuildingType } from '@/lib/db';

interface AntikYapiProps {
  buildingType: BuildingType;
  evolutionStage: number;
  isFaded: boolean;
  x: number;
  y: number;
  label: string;
}

function TempleSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <>
          <rect x="15" y="65" width="70" height="8" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="20" y1="65" x2="20" y2="73" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
          <line x1="80" y1="65" x2="80" y2="73" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
        </>
      )}
      {stage >= 1 && (
        <>
          <rect x="20" y="40" width="60" height="25" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="30" y1="40" x2="30" y2="65" stroke={color} strokeWidth="1" />
          <line x1="50" y1="40" x2="50" y2="65" stroke={color} strokeWidth="1" />
          <line x1="70" y1="40" x2="70" y2="65" stroke={color} strokeWidth="1" />
        </>
      )}
      {stage >= 2 && (
        <>
          <line x1="20" y1="40" x2="20" y2="25" stroke={color} strokeWidth="1.5" />
          <line x1="80" y1="40" x2="80" y2="25" stroke={color} strokeWidth="1.5" />
          <line x1="20" y1="25" x2="80" y2="25" stroke={color} strokeWidth="1.5" />
          <line x1="35" y1="25" x2="35" y2="40" stroke={color} strokeWidth="1" />
          <line x1="65" y1="25" x2="65" y2="40" stroke={color} strokeWidth="1" />
        </>
      )}
      {stage >= 3 && (
        <>
          <line x1="15" y1="25" x2="50" y2="8" stroke={color} strokeWidth="1.5" />
          <line x1="85" y1="25" x2="50" y2="8" stroke={color} strokeWidth="1.5" />
          <line x1="30" y1="25" x2="50" y2="14" stroke={color} strokeWidth="0.8" strokeDasharray="3 2" />
          <line x1="70" y1="25" x2="50" y2="14" stroke={color} strokeWidth="0.8" strokeDasharray="3 2" />
        </>
      )}
      {stage >= 4 && (
        <>
          <line x1="50" y1="8" x2="50" y2="3" stroke={color} strokeWidth="1.5" />
          <circle cx="50" cy="2" r="1.5" fill={color} />
          <line x1="25" y1="40" x2="25" y2="65" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="75" y1="40" x2="75" y2="65" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
          <path d="M 30 40 Q 40 35 50 40 Q 60 35 70 40" fill="none" stroke={color} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
}

function AmphitheaterSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <ellipse cx="50" cy="68" rx="40" ry="8" fill="none" stroke={color} strokeWidth="1.5" />
      )}
      {stage >= 1 && (
        <>
          <path d="M 15 68 Q 15 50 25 45" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M 85 68 Q 85 50 75 45" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="25" y1="45" x2="75" y2="45" stroke={color} strokeWidth="1" strokeDasharray="3 2" />
        </>
      )}
      {stage >= 2 && (
        <>
          <path d="M 20 68 Q 20 42 30 35" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M 80 68 Q 80 42 70 35" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="30" y1="35" x2="70" y2="35" stroke={color} strokeWidth="1.5" />
          <line x1="40" y1="45" x2="40" y2="35" stroke={color} strokeWidth="0.8" />
          <line x1="60" y1="45" x2="60" y2="35" stroke={color} strokeWidth="0.8" />
        </>
      )}
      {stage >= 3 && (
        <>
          <path d="M 25 68 Q 25 35 35 28" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M 75 68 Q 75 35 65 28" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="35" y1="28" x2="65" y2="28" stroke={color} strokeWidth="1.5" />
          <path d="M 35 35 Q 50 30 65 35" fill="none" stroke={color} strokeWidth="0.8" />
        </>
      )}
      {stage >= 4 && (
        <>
          <path d="M 30 68 Q 30 28 40 22" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M 70 68 Q 70 28 60 22" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="40" y1="22" x2="60" y2="22" stroke={color} strokeWidth="1.5" />
          <line x1="45" y1="28" x2="45" y2="22" stroke={color} strokeWidth="0.8" />
          <line x1="55" y1="28" x2="55" y2="22" stroke={color} strokeWidth="0.8" />
          <path d="M 42 60 Q 50 55 58 60" fill="none" stroke={color} strokeWidth="0.8" />
          <path d="M 44 55 Q 50 50 56 55" fill="none" stroke={color} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
}

function TowerSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <rect x="35" y="60" width="30" height="12" fill="none" stroke={color} strokeWidth="1.5" />
      )}
      {stage >= 1 && (
        <>
          <rect x="38" y="35" width="24" height="25" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="42" y1="35" x2="42" y2="60" stroke={color} strokeWidth="0.8" />
          <line x1="58" y1="35" x2="58" y2="60" stroke={color} strokeWidth="0.8" />
        </>
      )}
      {stage >= 2 && (
        <>
          <rect x="40" y="18" width="20" height="17" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="45" y1="18" x2="45" y2="35" stroke={color} strokeWidth="0.8" />
          <line x1="55" y1="18" x2="55" y2="35" stroke={color} strokeWidth="0.8" />
          <line x1="38" y1="45" x2="62" y2="45" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
        </>
      )}
      {stage >= 3 && (
        <>
          <line x1="38" y1="18" x2="35" y2="10" stroke={color} strokeWidth="1.5" />
          <line x1="62" y1="18" x2="65" y2="10" stroke={color} strokeWidth="1.5" />
          <line x1="35" y1="10" x2="65" y2="10" stroke={color} strokeWidth="1.5" />
          <line x1="50" y1="10" x2="50" y2="5" stroke={color} strokeWidth="1" />
        </>
      )}
      {stage >= 4 && (
        <>
          <line x1="35" y1="10" x2="32" y2="5" stroke={color} strokeWidth="1" />
          <line x1="65" y1="10" x2="68" y2="5" stroke={color} strokeWidth="1" />
          <line x1="32" y1="5" x2="68" y2="5" stroke={color} strokeWidth="1.5" />
          <rect x="46" y="50" width="8" height="10" fill="none" stroke={color} strokeWidth="0.8" />
          <path d="M 46 50 Q 50 47 54 50" fill="none" stroke={color} strokeWidth="0.8" />
          <circle cx="50" cy="3" r="1.5" fill={color} />
        </>
      )}
    </g>
  );
}

function ColumnSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <rect x="42" y="62" width="16" height="8" fill="none" stroke={color} strokeWidth="1.5" />
      )}
      {stage >= 1 && (
        <>
          <rect x="44" y="30" width="12" height="32" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="44" y1="40" x2="56" y2="40" stroke={color} strokeWidth="0.5" strokeDasharray="2 3" />
          <line x1="44" y1="50" x2="56" y2="50" stroke={color} strokeWidth="0.5" strokeDasharray="2 3" />
        </>
      )}
      {stage >= 2 && (
        <>
          <rect x="40" y="25" width="20" height="5" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M 40 25 Q 50 20 60 25" fill="none" stroke={color} strokeWidth="0.8" />
        </>
      )}
      {stage >= 3 && (
        <>
          <rect x="38" y="20" width="24" height="5" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="38" y1="20" x2="38" y2="25" stroke={color} strokeWidth="1" />
          <line x1="62" y1="20" x2="62" y2="25" stroke={color} strokeWidth="1" />
          <path d="M 38 20 Q 50 15 62 20" fill="none" stroke={color} strokeWidth="1" />
        </>
      )}
      {stage >= 4 && (
        <>
          <path d="M 36 20 Q 50 10 64 20" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="50" cy="10" r="2" fill={color} />
          <line x1="44" y1="30" x2="56" y2="30" stroke={color} strokeWidth="0.5" strokeDasharray="1 2" />
          <line x1="44" y1="55" x2="56" y2="55" stroke={color} strokeWidth="0.5" strokeDasharray="1 2" />
          <path d="M 44 30 Q 50 28 56 30" fill="none" stroke={color} strokeWidth="0.5" />
        </>
      )}
    </g>
  );
}

function PyramidSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <>
          <line x1="15" y1="68" x2="85" y2="68" stroke={color} strokeWidth="1.5" />
          <line x1="25" y1="68" x2="50" y2="55" stroke={color} strokeWidth="1" strokeDasharray="3 2" />
          <line x1="75" y1="68" x2="50" y2="55" stroke={color} strokeWidth="1" strokeDasharray="3 2" />
        </>
      )}
      {stage >= 1 && (
        <>
          <line x1="20" y1="68" x2="50" y2="40" stroke={color} strokeWidth="1.5" />
          <line x1="80" y1="68" x2="50" y2="40" stroke={color} strokeWidth="1.5" />
          <line x1="20" y1="68" x2="80" y2="68" stroke={color} strokeWidth="1.5" />
        </>
      )}
      {stage >= 2 && (
        <>
          <line x1="30" y1="55" x2="70" y2="55" stroke={color} strokeWidth="0.8" strokeDasharray="3 2" />
          <line x1="35" y1="48" x2="65" y2="48" stroke={color} strokeWidth="0.8" strokeDasharray="3 2" />
          <line x1="40" y1="68" x2="50" y2="40" stroke={color} strokeWidth="0.5" strokeDasharray="2 3" />
          <line x1="60" y1="68" x2="50" y2="40" stroke={color} strokeWidth="0.5" strokeDasharray="2 3" />
        </>
      )}
      {stage >= 3 && (
        <>
          <line x1="25" y1="62" x2="75" y2="62" stroke={color} strokeWidth="0.8" />
          <line x1="32" y1="52" x2="68" y2="52" stroke={color} strokeWidth="0.8" />
          <line x1="38" y1="45" x2="62" y2="45" stroke={color} strokeWidth="0.8" />
          <line x1="44" y1="68" x2="50" y2="40" stroke={color} strokeWidth="0.5" />
          <line x1="56" y1="68" x2="50" y2="40" stroke={color} strokeWidth="0.5" />
        </>
      )}
      {stage >= 4 && (
        <>
          <line x1="50" y1="40" x2="50" y2="35" stroke={color} strokeWidth="1.5" />
          <circle cx="50" cy="33" r="2" fill={color} />
          <path d="M 42 68 L 45 62 L 48 68" fill="none" stroke={color} strokeWidth="0.8" />
          <path d="M 52 68 L 55 62 L 58 68" fill="none" stroke={color} strokeWidth="0.8" />
          <line x1="22" y1="65" x2="78" y2="65" stroke={color} strokeWidth="0.5" strokeDasharray="1 2" />
        </>
      )}
    </g>
  );
}

function ArchSVG({ stage, color }: { stage: number; color: string }) {
  return (
    <g>
      {stage >= 0 && (
        <>
          <rect x="25" y="60" width="15" height="10" fill="none" stroke={color} strokeWidth="1.5" />
          <rect x="60" y="60" width="15" height="10" fill="none" stroke={color} strokeWidth="1.5" />
        </>
      )}
      {stage >= 1 && (
        <>
          <rect x="28" y="35" width="10" height="25" fill="none" stroke={color} strokeWidth="1.5" />
          <rect x="62" y="35" width="10" height="25" fill="none" stroke={color} strokeWidth="1.5" />
        </>
      )}
      {stage >= 2 && (
        <>
          <path d="M 28 35 Q 50 15 72 35" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="38" y1="35" x2="38" y2="60" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="62" y1="35" x2="62" y2="60" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
        </>
      )}
      {stage >= 3 && (
        <>
          <path d="M 25 35 Q 50 12 75 35" fill="none" stroke={color} strokeWidth="1.5" />
          <line x1="25" y1="35" x2="25" y2="40" stroke={color} strokeWidth="1.5" />
          <line x1="75" y1="35" x2="75" y2="40" stroke={color} strokeWidth="1.5" />
          <line x1="25" y1="40" x2="75" y2="40" stroke={color} strokeWidth="1" />
        </>
      )}
      {stage >= 4 && (
        <>
          <line x1="25" y1="40" x2="25" y2="30" stroke={color} strokeWidth="1.5" />
          <line x1="75" y1="40" x2="75" y2="30" stroke={color} strokeWidth="1.5" />
          <line x1="25" y1="30" x2="75" y2="30" stroke={color} strokeWidth="1.5" />
          <path d="M 25 30 Q 50 8 75 30" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="50" cy="8" r="2" fill={color} />
          <path d="M 42 60 Q 50 50 58 60" fill="none" stroke={color} strokeWidth="0.8" />
          <line x1="42" y1="60" x2="42" y2="70" stroke={color} strokeWidth="0.8" />
          <line x1="58" y1="60" x2="58" y2="70" stroke={color} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
}

const BUILDING_SVGS: Record<BuildingType, React.FC<{ stage: number; color: string }>> = {
  temple: TempleSVG,
  amphitheater: AmphitheaterSVG,
  tower: TowerSVG,
  column: ColumnSVG,
  pyramid: PyramidSVG,
  arch: ArchSVG,
};

export function AntikYapi({ buildingType, evolutionStage, isFaded, x, y, label }: AntikYapiProps) {
  const BuildingSVG = BUILDING_SVGS[buildingType] || TempleSVG;
  const strokeColor = isFaded ? '#b8b8b8' : '#2a2a2a';
  const textColor = isFaded ? '#b8b8b8' : '#2a2a2a';
  const dotFill = isFaded ? '#b8b8b8' : '#484848';
  const dotStroke = isFaded ? '#b8b8b8' : '#484848';

  return (
    <g
      transform={`translate(${x}, ${y})`}
      opacity={isFaded ? 0.3 : 1}
      style={{ transition: 'opacity 0.5s ease' }}
    >
      <BuildingSVG stage={evolutionStage} color={strokeColor} />
      <text
        x="50"
        y="80"
        textAnchor="middle"
        fill={textColor}
        fontSize="9"
        fontFamily="Georgia, serif"
      >
        {label.length > 12 ? label.substring(0, 11) + '..' : label}
      </text>
      {[0, 1, 2, 3, 4].map((s) => (
        <circle
          key={s}
          cx={30 + s * 10}
          cy="88"
          r="2.5"
          fill={s <= evolutionStage ? dotFill : 'none'}
          stroke={dotStroke}
          strokeWidth="1"
        />
      ))}
    </g>
  );
}
