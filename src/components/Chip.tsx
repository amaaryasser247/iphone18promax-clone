import React from 'react';
import { appleImg } from '../utils';

export interface ChipProps {
  className?: string;
}

/**
 * Pure-CSS render of the A20 Pro chip — rose-gold metal on a burgundy substrate.
 */
const Chip: React.FC<ChipProps> = ({ className = '' }) => {
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* outer glow */}
      <div className="absolute -inset-[18%] rounded-full bg-burgundy-500/45 blur-[70px] animate-glow" />

      {/* substrate with circuit traces */}
      <div
        className="absolute inset-0 rounded-[18%] border border-rose-gold/25"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(232,185,166,0.08) 0 1px, transparent 1px 14px), repeating-linear-gradient(0deg, rgba(232,185,166,0.08) 0 1px, transparent 1px 14px), radial-gradient(circle at 30% 20%, #4a1020 0%, #1a0508 70%)',
          boxShadow:
            '0 40px 120px -30px rgba(142,27,50,0.9), inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      />

      {/* die */}
      <div
        className="absolute inset-[14%] rounded-[14%] flex-center flex-col gap-[4%] overflow-hidden"
        style={{
          background:
            'linear-gradient(145deg, #f6ddd3 0%, #c9917f 28%, #7a2b3b 62%, #3f0d18 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -10px 30px rgba(26,5,8,0.65), 0 18px 40px -10px rgba(0,0,0,0.9)',
        }}
      >
        {/* brushed sheen */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background:
              'repeating-linear-gradient(115deg, rgba(255,255,255,0.25) 0 2px, transparent 2px 6px)',
          }}
        />
        <div className="relative flex items-center gap-[6%] w-full justify-center">
          <img
            src={appleImg}
            alt="Apple Silicon"
            className="w-[18%] invert opacity-80 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]"
          />
          <span className="text-[clamp(1.5rem,7vw,5.5rem)] leading-none font-bold tracking-tightest text-burgundy-950/85 drop-shadow-[0_1px_0_rgba(255,255,255,0.35)]">
            A20
          </span>
        </div>
        <span className="relative text-[clamp(0.8rem,2.6vw,2rem)] font-bold tracking-[0.2em] text-burgundy-950/80">
          PRO
        </span>
      </div>
    </div>
  );
};

export default Chip;
