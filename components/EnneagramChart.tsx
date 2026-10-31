
import React from 'react';

interface EnneagramChartProps {
  scores: { type: string; score: number; fullType: number }[];
  size?: number;
}

const EnneagramChart: React.FC<EnneagramChartProps> = ({ scores, size = 400 }) => {
  const center = size / 2;
  const radius = (size / 2) * 0.8;
  const labelRadius = (size / 2) * 0.92;
  const scoreRadius = (size / 2) * 0.75;

  // Enneagram points (9 is at the top)
  const getPoint = (type: number, r: number) => {
    const angle = ((type % 9) * 40 - 90) * (Math.PI / 180);
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  const points = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(t => getPoint(t, radius));
  const labelPoints = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(t => getPoint(t, labelRadius));
  
  // Map scores to points
  const maxScore = 15; // Assuming max score per type is around 15 (3 questions * 5)
  const scorePoints = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(t => {
    const scoreObj = (Array.isArray(scores) ? scores : []).find(s => 
      Number(s.fullType) === Number(t) || 
      (s.type && typeof s.type === 'string' && s.type.includes(String(t)))
    );
    const score = scoreObj ? scoreObj.score : 0;
    const r = (score / maxScore) * scoreRadius;
    return getPoint(t, r);
  });

  // Find top types with scores > 0
  const sortedScores = [...(Array.isArray(scores) ? scores : [])]
    .filter(s => Number(s.score) > 0)
    .sort((a, b) => b.score - a.score);
  
  const topTypeObj = sortedScores[0];
  const topType = topTypeObj ? (Number(topTypeObj.fullType) || parseInt(String(topTypeObj.type || '').replace(/\D/g, '')) || null) : null;
  
  const top3Types = sortedScores.slice(0, 3).map(s => Number(s.fullType) || parseInt(String(s.type || '').replace(/\D/g, '')) || 0);

  // Colors - Using brand colors from index.html
  const COLORS = {
    dominant: "#F27D26", // brand-orange (vibrant)
    secondary: "#6A4BC3", // brand-purple (vibrant)
    inactive: "#CBD5E1", // slate-300
    textDominant: "#FFFFFF",
    textInactive: "#475569" // slate-600
  };

  // Integration/Disintegration paths
  const paths: Record<number, { integration: number, disintegration: number }> = {
    1: { integration: 7, disintegration: 4 },
    2: { integration: 4, disintegration: 8 },
    3: { integration: 6, disintegration: 9 },
    4: { integration: 1, disintegration: 2 },
    5: { integration: 8, disintegration: 7 },
    6: { integration: 9, disintegration: 3 },
    7: { integration: 5, disintegration: 1 },
    8: { integration: 2, disintegration: 5 },
    9: { integration: 3, disintegration: 6 },
  };

  const topTypePaths = topType ? paths[topType] : null;

  // Internal lines
  const triangle = [9, 3, 6, 9].map(t => getPoint(t, radius));
  const hexad = [1, 4, 2, 8, 5, 7, 1].map(t => getPoint(t, radius));

  const scorePath = scorePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Outer Circle */}
        <circle cx={center} cy={center} r={radius} fill="none" stroke="#e2e8f0" strokeWidth="2" />
        
        {/* Integration/Disintegration Paths for Top Type */}
        {topType && topTypePaths && (
          <g>
            {/* Integration Line (Green) */}
            <line 
              x1={getPoint(topType, radius).x} y1={getPoint(topType, radius).y}
              x2={getPoint(topTypePaths.integration, radius).x} y2={getPoint(topTypePaths.integration, radius).y}
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="8 4"
              className="drop-shadow-sm"
            />
            {/* Disintegration Line (Red) */}
            <line 
              x1={getPoint(topType, radius).x} y1={getPoint(topType, radius).y}
              x2={getPoint(topTypePaths.disintegration, radius).x} y2={getPoint(topTypePaths.disintegration, radius).y}
              stroke="#ef4444"
              strokeWidth="3"
              strokeDasharray="8 4"
              className="drop-shadow-sm"
            />
          </g>
        )}

        {/* Internal Lines (Triangle 3-6-9) */}
        <path 
          d={triangle.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Internal Lines (Hexad 1-4-2-8-5-7) */}
        <path 
          d={hexad.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Score Area */}
        <path 
          d={scorePath}
          fill="rgba(106, 75, 195, 0.1)"
          stroke="#6A4BC3"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Points and Labels */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((t, i) => {
          const p = points[i];
          const lp = labelPoints[i];
          const sp = scorePoints[i];
          const isDominant = topType === t;
          const isSecondary = top3Types.includes(t) && !isDominant;
          
          const scoreObj = (Array.isArray(scores) ? scores : []).find(s => 
            Number(s.fullType) === Number(t) || 
            (s.type && typeof s.type === 'string' && s.type.includes(String(t)))
          );
          const score = scoreObj ? scoreObj.score : 0;

          return (
            <g key={t}>
              {/* Point on circle */}
              <circle 
                cx={p.x} 
                cy={p.y} 
                r={isDominant ? "12" : isSecondary ? "10" : "5"} 
                fill={isDominant ? COLORS.dominant : isSecondary ? COLORS.secondary : COLORS.inactive} 
                stroke="white"
                strokeWidth="2"
                className="transition-all duration-300 shadow-sm"
              />
              
              {/* Score point */}
              <circle 
                cx={sp.x} 
                cy={sp.y} 
                r={isDominant ? "8" : isSecondary ? "6" : "4"} 
                fill={isDominant ? COLORS.dominant : isSecondary ? COLORS.secondary : "#6A4BC3"} 
              />
              
              {/* Label */}
              <g className="cursor-default">
                <circle 
                  cx={lp.x} 
                  cy={lp.y} 
                  r={isDominant ? "18" : isSecondary ? "16" : "14"} 
                  fill={isDominant ? COLORS.dominant : isSecondary ? COLORS.secondary : "white"} 
                  stroke={isDominant || isSecondary ? "none" : "#e2e8f0"} 
                  strokeWidth="1" 
                  className="transition-all duration-300"
                />
                <text 
                  x={lp.x} 
                  y={lp.y} 
                  textAnchor="middle" 
                  dominantBaseline="middle"
                  fill={isDominant || isSecondary ? COLORS.textDominant : COLORS.textInactive}
                  className="text-[12px] font-black pointer-events-none"
                >
                  {t}
                </text>
              </g>

              {/* Score text */}
              {score > 0 && (
                <text 
                  x={sp.x} 
                  y={sp.y - 12} 
                  textAnchor="middle" 
                  fill="#64748b"
                  className="text-[10px] font-bold opacity-0 hover:opacity-100 transition-opacity"
                >
                  {score}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex gap-6 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.dominant }}></div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Baskın Tip</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.secondary }}></div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Yardımcı Tipler</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.inactive }}></div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Diğer</span>
        </div>
      </div>
    </div>
  );
};

export default EnneagramChart;
