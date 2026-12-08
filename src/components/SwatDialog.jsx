import React from 'react';
import './SwatDialog.css';

export default function SwatDialog({ unit = 'SWAT_1', mood = 'Calm', speaker, line, onClick }) {
  return (
    <div
      className={`swat-dialog ${onClick ? 'clickable' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
    >
      <div className="swat-portrait-box">
        <img
          src={`/swat/${unit}/${mood}.png`}
          alt={`${speaker || unit} (${mood})`}
          className="swat-portrait-img"
          draggable="false"
        />
      </div>
      <div className="swat-dialog-body">
        <div className="swat-dialog-meta">
          <span className="swat-speaker">{speaker || unit}</span>
          <span className="swat-mood-badge">{mood.toUpperCase()}</span>
        </div>
        <p className="swat-dialog-line">{line}</p>
      </div>
    </div>
  );
}

