import React from "react";
import "./Sprite.css";

/** Reusable 2D pixelated sprite-sheet animation. */
export function PixelSprite({
  sheet,
  frames,
  duration = "0.85s",
  scale = 1,
  flip = false,
  className = "",
}) {
  const totalW = 128 * frames;
  return (
    <div
      key={sheet}
      className={`pixel-sprite ${className}`.trim()}
      style={{
        width: "128px",
        height: "128px",
        backgroundImage: `url("${sheet}")`,
        backgroundSize: `${totalW}px 128px`,
        "--sheet-end": `-${totalW}px`,
        animation: `spriteSheet ${duration} steps(${frames}) infinite`,
        transform: `scale(${flip ? -scale : scale}, ${scale})`,
        transformOrigin: "bottom center",
      }}
    />
  );
}

export function Walk() {
  return (
    <div className="sprite-container">
      <div className="Walk"></div>
    </div>
  );
}

export function Run() {
  return (
    <div className="sprite-container">
      <div className="Run"></div>
    </div>
  );
}

export function Attack() {
  return (
    <div className="sprite-container">
      <div className="Attack"></div>
    </div>
  );
}

