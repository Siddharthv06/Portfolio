import React, { useState, useRef, useEffect } from "react";
import "./skill.css";
import useScrollReveal from '../hooks/useScrollReveal';
import { PixelSprite } from './Sprite';

// Using placeholder pixel art style images from external sources
// These are temporary - replace with your actual pixel art avatars
const skills = [
  {
    name: "REACT",
    type: "J",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    suit: "♦"
  },
  {
    name: "CSS",
    type: "A",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    suit: "♦"
  },
  {
    name: "PYTHON",
    type: "K",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    suit: "♠"
  },
  {
    name: "FASTAPI",
    type: "K",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    suit: "♠"
  },
  {
    name: "HTML",
    type: "Q",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg",
    suit: "♥"
  },
  {

    name: "JS",
    type: "J",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    suit: "♣"
  },
  {
    name: "GIT",
    type: "Q",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    suit: "♥"
  },

  {
    name: "AWS",
    type: "A",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    suit: "♦"
  },
  {
    name: "C++",
    type: "J",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    suit: "♣"
  },
  {
    name: "AI/ML",
    type: "A",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    suit: "♦"
  },
  {
    name: "FLUTTER",
    type: "K",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    suit: "♠"
  },
];

function Jump({ position, flipped, isJumping, jumpKey }) {
  return (
    <div
      className={`jump-container ${flipped ? 'flipped' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        opacity: position.ready ? 1 : 0,
        transition: position.ready
          ? 'left 0.6s cubic-bezier(0.32, 0, 0.25, 1) 0.12s, top 0.6s cubic-bezier(0.32, 0, 0.25, 1) 0.12s'
          : 'none'
      }}
    >
      <div key={jumpKey} className={`jump-arc ${isJumping ? 'jumping' : ''}`}>
        <div className={isJumping ? 'jump' : 'idle'}></div>
      </div>
    </div>
  );
}


export default function Skill() {
  const [shuffled, setShuffled] = useState(skills);
  const [jumpPosition, setJumpPosition] = useState({ x: 0, y: 0, ready: false });
  const [flipped, setFlipped] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [jumpKey, setJumpKey] = useState(0);
  const [raiderAction, setRaiderAction] = useState('idle');
  const [bumpedCard, setBumpedCard] = useState(null);
  const [rippleCard, setRippleCard] = useState(null);
  const [waveShuffle, setWaveShuffle] = useState(false);
  const activeCardRef = useRef(0);
  const jumpTimerRef = useRef(null);
  const bumpTimerRef = useRef(null);
  const cardRefs = useRef([]);
  const containerRef = useRef(null);
  const revealRef = useScrollReveal();

  // Combine refs
  const combinedRef = (el) => {
    containerRef.current = el;
    revealRef.current = el;
  };

  const updateJumpPosition = (cardIndex, animate = true) => {
    const card = cardRefs.current[cardIndex];
    const container = containerRef.current;
    if (!card || !container) return;

    const cardRect = card.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // Seat feet flush on top edge of target card
    const x = (cardRect.left - containerRect.left) + (cardRect.width / 2);
    const y = (cardRect.top - containerRect.top) - 128;

    activeCardRef.current = cardIndex;
    setJumpPosition(prev => {
      if (animate && prev.ready && Math.abs(x - prev.x) > 1) {
        setFlipped(x < prev.x);
      }
      return { x, y, ready: true };
    });

    if (!animate) return;

    setJumpKey(k => k + 1);
    setIsJumping(true);
    clearTimeout(jumpTimerRef.current);
    clearTimeout(bumpTimerRef.current);
    // Bounce the target playing card and ripple neighbors right at 86% impact (705ms)
    bumpTimerRef.current = setTimeout(() => {
      setBumpedCard(cardIndex);
      setRippleCard(cardIndex);
      setTimeout(() => setBumpedCard(c => (c === cardIndex ? null : c)), 360);
      setTimeout(() => setRippleCard(c => (c === cardIndex ? null : c)), 320);
    }, 705);
    jumpTimerRef.current = setTimeout(() => setIsJumping(false), 820);
  };

  useEffect(() => {
    updateJumpPosition(0, false);
    const handleResize = () => updateJumpPosition(activeCardRef.current, false);
    window.addEventListener('resize', handleResize);
    // Periodic practice bat swing on Raider_3
    const swingTimer = setInterval(() => {
      setRaiderAction(prev => (prev === 'idle' ? 'ready' : 'idle'));
    }, 2800);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(jumpTimerRef.current);
      clearTimeout(bumpTimerRef.current);
      clearInterval(swingTimer);
    };
  }, []);

  const shuffleDeck = () => {
    const newDeck = [...shuffled].sort(() => Math.random() - 0.5);
    setShuffled(newDeck);
    setRaiderAction('swing');
    setWaveShuffle(true);
    setTimeout(() => setRaiderAction('idle'), 550);
    setTimeout(() => setWaveShuffle(false), 750);
    // Realign after shuffle
    setTimeout(() => updateJumpPosition(activeCardRef.current, true), 50);
  };

  const handleCardHover = (index) => {
    updateJumpPosition(index, true);
  };

  return (
    <section id="skills" className="skills-container scroll-reveal" ref={combinedRef}>
      <Jump position={jumpPosition} flipped={flipped} isJumping={isJumping} jumpKey={jumpKey} />
      <h2 className="skills-title">SKILL DECK</h2>
      <div className="skills-grid">
        {shuffled.map((skill, index) => (
          <div
            key={index}
            ref={el => cardRefs.current[index] = el}
            className={`card ${skill.type.toLowerCase()} ${
              bumpedCard === index
                ? 'ui-bump'
                : rippleCard !== null && Math.abs(rippleCard - index) === 1
                  ? 'ui-ripple'
                  : ''
            } ${waveShuffle ? 'card-wave' : ''}`}
            style={waveShuffle ? { '--card-i': index } : undefined}
            onMouseEnter={() => handleCardHover(index)}
          >
            <div className="card-corner top-left">
              <div className="card-rank">{skill.type}</div>
              <div className="card-suit">{skill.suit}</div>
            </div>

            <img src={skill.img} alt={skill.name} className="card-img" />
            <div className="card-content">{skill.name}</div>

            <div className="card-corner bottom-right">
              <div className="card-suit inverted">{skill.suit}</div>
              <div className="card-rank inverted">{skill.type}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="shuffle-row">
        <div
          className="skill-raider"
          onClick={() => {
            setRaiderAction('jump');
            setTimeout(() => setRaiderAction('idle'), 700);
          }}
          title="Raider-03 — click to jump!"
        >
          <PixelSprite
            sheet={`/sprites/Raider_3/${raiderAction === 'swing' ? 'Attack_3' : raiderAction === 'ready' ? 'Attack_1' : raiderAction === 'jump' ? 'Jump' : 'Idle_2'}.png`}
            frames={raiderAction === 'swing' ? 4 : raiderAction === 'ready' ? 5 : raiderAction === 'jump' ? 8 : 5}
            duration={raiderAction === 'swing' ? '0.45s' : raiderAction === 'jump' ? '0.7s' : '0.75s'}
            scale={1.35}
          />
        </div>
        <button
          onClick={shuffleDeck}
          onMouseEnter={() => setRaiderAction('ready')}
          onMouseLeave={() => setRaiderAction('idle')}
          className="shuffle-btn"
        >
          🎲 SHUFFLE DECK
        </button>
      </div>
      <p className="legend">
        ACE = Top Tier Expert &nbsp;|&nbsp; KING = Consider It Done<br />
        QUEEN = I Can Do &nbsp;|&nbsp; JACK = Confident
      </p>
    </section>
  );
}
