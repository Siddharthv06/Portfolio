import React, { useState, useEffect } from 'react';
import './footer.css';
import { PixelSprite } from './Sprite';

const FOOTER_DUEL = [
  { g: 'Walk', gf: 10, s: '/Walk.png', sf: 9, pos: 'approach', spark: null, ms: 1200 },
  { g: 'Attack', gf: 5, s: '/Hurt.png', sf: 3, pos: 'clash', spark: 'SMASH!', ms: 650 },
  { g: 'Hurt', gf: 4, s: '/Attack_2.png', sf: 4, pos: 'clash', spark: 'SLASH!', ms: 650 },
  { g: 'Jump', gf: 10, s: '/Walk.png', sf: 9, pos: 'split', spark: 'JUMP!', ms: 820 },
];

export default function Footer() {
  const [duelIdx, setDuelIdx] = useState(0);
  const [fast, setFast] = useState(false);

  useEffect(() => {
    const d = FOOTER_DUEL[duelIdx];
    const t = setTimeout(() => setDuelIdx(i => (i + 1) % FOOTER_DUEL.length), fast ? d.ms * 0.7 : d.ms);
    return () => clearTimeout(t);
  }, [duelIdx, fast]);

  const d = FOOTER_DUEL[duelIdx];
  const socialLinks = [
    {
      name: 'GITHUB',
      url: 'https://github.com/Siddharthv06',
      icon: 'fab fa-github',
      color: '#333'
    },
    {
      name: 'LINKEDIN',
      url: 'https://www.linkedin.com/in/siddharth-vishwakarma-54971823b/',
      icon: 'fab fa-linkedin',
      color: '#0077B5'
    },
    {
      name: 'GMAIL',
      url: 'mailto:siddharthv210106@gmail.com',
      icon: 'fas fa-envelope',
      color: '#EA4335'
    }
  ];

  return (
    <footer
      className="footer"
      onMouseEnter={() => setFast(true)}
      onMouseLeave={() => setFast(false)}
    >
      {/* Live Gangster vs Samurai duel along the footer top edge */}
      <div className={`footer-duel duel-${d.pos}`}>
        <div className="footer-duelist footer-duelist-left" onClick={() => setDuelIdx(1)} title="Click to strike!">
          <PixelSprite
            sheet={`/sprites/Gangsters_3/${d.g}.png`}
            frames={d.gf}
            duration={fast ? '0.55s' : '0.8s'}
            scale={1.38}
          />
        </div>
        {d.spark && (
          <span key={duelIdx} className="fight-spark" style={{ left: '50%', top: '-48px' }}>
            {d.spark}
          </span>
        )}
        <div className="footer-duelist footer-duelist-right" onClick={() => setDuelIdx(2)} title="Click to slash!">
          <PixelSprite
            sheet={d.s}
            frames={d.sf}
            duration={fast ? '0.5s' : '0.75s'}
            scale={1.38}
            flip
          />
        </div>
      </div>

      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>SIDDHARTH</h3>
            <p>Full Stack Developer & Pixel Art Enthusiast</p>
            <p className="footer-tagline">Turning Ideas into Digital Reality</p>
          </div>

          <div className="footer-links">
            <h4>CONNECT WITH ME</h4>
            <div className="social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className={`footer-link ${d.pos === 'clash' ? 'ui-ripple' : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  style={{ '--link-color': link.color }}
                >
                  <i className={link.icon}></i>
                  <span className="link-label">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <p>&copy; {new Date().getFullYear()} Siddharth. Built with passion and pixels. All rights reserved.</p>
          <p className="footer-tech">Made with React & Vite </p>
        </div>
      </div>
    </footer>
  );
}