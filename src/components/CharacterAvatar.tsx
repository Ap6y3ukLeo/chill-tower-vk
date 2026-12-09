import React, { useEffect, useRef } from 'react';
import { CharacterId } from '../types';
import { drawCharacterModel } from '../utils/characterRenderer';

interface CharacterAvatarProps {
  characterId: CharacterId;
  size?: number;
  animated?: boolean;
  className?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  characterId,
  size = 56,
  animated = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    let rafId = 0;

    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const bob = animated ? Math.sin(now * 0.0045) * 2.2 : 0;
      const tilt = animated ? Math.sin(now * 0.0025) * 0.06 : 0;
      const vySim = animated ? Math.cos(now * 0.0045) * 3.5 : -2;
      const scale = (size / 66) * (animated ? 1 + Math.sin(now * 0.0045) * 0.025 : 1);

      ctx.save();
      ctx.translate(size / 2, size / 2 + 2 + bob);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);
      drawCharacterModel(ctx, characterId, vySim, { withHalo: true, timeMs: now });
      ctx.restore();

      if (animated) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [characterId, size, animated]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`block shrink-0 ${className}`}
    />
  );
};
