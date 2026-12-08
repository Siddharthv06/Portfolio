import React, { useState, useEffect, useRef } from 'react';
import './Projects.css';
import useScrollReveal from '../hooks/useScrollReveal';
import SwatDialog from './SwatDialog';
import { PixelSprite } from './Sprite';

const projects = [
  {
    id: 1,
    title: "Brain Tumor Detector",
    description: "AI based brain tumor predictor trained from scratch. The predictor accuracy is 98.0% ",
    technologies: ["Python", "TensorFlow", "Keras", "Machine Learning"],
    githubUrl: "https://github.com/Siddharthv06/Brain-Tumor-Detector",
    liveUrl: "https://github.com/Siddharthv06/Brain-Tumor-Detector",
    image: "braintumor.png"
  },

  {
    id: 2,
    title: "PaperWave",
    description: "PaperWave is a music app with unique inifinite song scroll feature based on our mood and unique UI",
    technologies: ["Dart", "Flutter", "Material UI", "Itune", "jamendo"],
    githubUrl: "https://github.com/Siddharthv06/PaperWave",
    liveUrl: "https://github.com/Siddharthv06/PaperWave",
    image: "paperwave.png"

  },
  {
    id: 3,
    title: "PROFESSIONAL PHOTOGRAPHY",
    description: "Professional photography website with portfolio display and contact form",
    technologies: ["JavaScript", "API", "CSS3", "HTML5"],
    githubUrl: "https://github.com/Siddharthv06/Professional-photography-website",
    liveUrl: "https://ravi-photos.onrender.com/",
    image: "photo.png"
  },
  {
    id: 4,
    title: "WHATSAPP AUTOMATION",
    description: "Server based whatApp automation using FastAPI and SQLlite",
    technologies: ["Python", "FastAPI", "SQLlite", "HTML5", "CSS3", "LocalStorage"],
    githubUrl: "https://github.com/Siddharthv06/WhatsApp-Automation",
    liveUrl: "https://github.com/Siddharthv06/WhatsApp-Automation",
    image: ""
  },
  {
    id: 5,
    title: "CROWD PANIC DETECTOR",
    description: "AI that acceses the camera and detects crowd panic and alerts the user.",
    technologies: ["Python", "OpenCV", "Machine Learning"],
    githubUrl: "https://github.com/Siddharthv06/Crowd-Disaster-managment",
    liveUrl: "https://github.com/Siddharthv06/Crowd-Disaster-managment",
    image: ""
  },
  {
    id: 6,
    title: "PORTFOLIO",
    description: "Personal portfolio website with pixel art design and interactive elements",
    technologies: ["React", "CSS3", "JavaScript", "Vite"],
    githubUrl: "https://github.com/Siddharthv06/Portfolio",
    liveUrl: "https://portfolio-yx5q.onrender.com/",
    image: "pixel.png"
  },

];

const SKIRMISH = [
  { r1: 'Shot', r1f: 12, r2: 'Hurt', r2f: 3, spark: 'PEW!', mood: 'Special', line: 'Incoming crossfire — shields up!' },
  { r1: 'Hurt', r1f: 2, r2: 'Shot_2', r2f: 4, spark: 'HIT!', mood: 'Aggression', line: 'Raider-02 returning fire!' },
  { r1: 'Attack_1', r1f: 6, r2: 'Jump', r2f: 7, spark: 'DODGE!', mood: 'Talk', line: 'Hover any project card to inspect!' },
];

export default function Projects() {
  const [animState, setAnimState] = useState('walk');
  const [facingLeft, setFacingLeft] = useState(false);
  const [skirmishIdx, setSkirmishIdx] = useState(0);
  const [bumpedProject, setBumpedProject] = useState(null);
  const [raiderOverride, setRaiderOverride] = useState(null);
  const [comms, setComms] = useState({ mood: 'Calm', line: 'Hover any project file to inspect intel.' });
  const hoveredIndexRef = useRef(null);
  const gridRef = useRef(null);
  const characterRef = useRef(null);
  const cardsRef = useRef([]);
  const isVisibleRef = useRef(false);
  const physRef = useRef({
    x: 80,
    y: 0,
    vy: 0,
    dir: 1,
    grounded: true,
    leap: null,
  });

  // Pause 60fps patrol & skirmish timer whenever Projects is off-screen
  useEffect(() => {
    let timer;
    const obs = new IntersectionObserver(([entry]) => {
      isVisibleRef.current = entry.isIntersecting;
      if (entry.isIntersecting && !timer) {
        timer = setInterval(() => setSkirmishIdx(i => (i + 1) % SKIRMISH.length), 1500);
      } else if (!entry.isIntersecting && timer) {
        clearInterval(timer);
        timer = null;
      }
    }, { rootMargin: '150px 0px' });
    if (gridRef.current) obs.observe(gridRef.current);
    return () => {
      obs.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();
    let curState = 'walk';
    let curLeft = false;

    const setStateIfChanged = (nextState, nextLeft) => {
      if (nextState !== curState) {
        curState = nextState;
        setAnimState(nextState);
      }
      if (nextLeft !== curLeft) {
        curLeft = nextLeft;
        setFacingLeft(nextLeft);
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const grid = gridRef.current;
      const charEl = characterRef.current;
      if (isVisibleRef.current && grid && charEl) {
        const p = physRef.current;
        const hoveredIdx = hoveredIndexRef.current;
        const targetCard = hoveredIdx !== null ? cardsRef.current[hoveredIdx] : null;

        if (targetCard) {
          const tx = targetCard.offsetLeft + targetCard.offsetWidth / 2;
          const ty = targetCard.offsetTop;

          if (!p.leap || p.leap.idx !== hoveredIdx) {
            const dx = tx - p.x;
            const dy = ty - p.y;
            if (Math.hypot(dx, dy) > 6) {
              p.leap = { idx: hoveredIdx, sx: p.x, sy: p.y, tx, ty, t: 0 };
              p.grounded = false;
              setStateIfChanged('jump', dx < 0);
            } else {
              p.x = tx;
              p.y = ty;
              p.grounded = true;
              setStateIfChanged('sit', curLeft);
            }
          }

          if (p.leap) {
            p.leap.t = Math.min(1, p.leap.t + dt / 0.55);
            const u = p.leap.t;
            const arcHeight = Math.min(110, 50 + Math.abs(p.leap.ty - p.leap.sy) * 0.25);
            p.x = p.leap.sx + (p.leap.tx - p.leap.sx) * u;
            p.y = p.leap.sy + (p.leap.ty - p.leap.sy) * u - 4 * arcHeight * u * (1 - u);
            if (u >= 1) {
              const landedIdx = p.leap.idx;
              p.x = p.leap.tx;
              p.y = p.leap.ty;
              p.leap = null;
              p.grounded = true;
              setStateIfChanged('sit', curLeft);
              setBumpedProject(landedIdx);
              setTimeout(() => setBumpedProject(b => (b === landedIdx ? null : b)), 360);
            }
          }
        } else {
          // Return from a lower row card back onto the top ledge before patrolling
          if (p.y > 4 && !p.leap) {
            p.leap = { idx: -1, sx: p.x, sy: p.y, tx: p.x, ty: 0, t: 0 };
            setStateIfChanged('jump', curLeft);
          }

          if (p.leap) {
            p.leap.t = Math.min(1, p.leap.t + dt / 0.5);
            const u = p.leap.t;
            p.y = p.leap.sy * (1 - u) - 220 * u * (1 - u);
            if (u >= 1) {
              p.y = 0;
              p.leap = null;
              p.grounded = true;
            }
          } else {
            const minX = 48;
            const maxX = Math.max(minX + 10, grid.offsetWidth - 48);
            p.x += p.dir * 68 * dt;
            if (p.x >= maxX) { p.x = maxX; p.dir = -1; }
            if (p.x <= minX) { p.x = minX; p.dir = 1; }

            // Check if walking over a top-row card or a gap between cards
            const landedIdx = cardsRef.current.findIndex((card) =>
              card && card.offsetTop < 20 &&
              p.x >= card.offsetLeft + 8 &&
              p.x <= card.offsetLeft + card.offsetWidth - 8
            );

            if (landedIdx === -1 && p.grounded) {
              p.vy = -310;
              p.grounded = false;
            }

            if (!p.grounded) {
              p.vy += 900 * dt;
              p.y += p.vy * dt;
              if (p.y >= 0) {
                p.y = 0;
                p.vy = 0;
                p.grounded = true;
                if (landedIdx !== -1) {
                  setBumpedProject(landedIdx);
                  setTimeout(() => setBumpedProject(b => (b === landedIdx ? null : b)), 340);
                }
              }
            }

            setStateIfChanged(p.grounded ? 'walk' : 'jump', p.dir < 0);
          }
        }

        charEl.style.transform = `translate3d(${p.x - 48}px, ${p.y - 64}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const sectionRef = useScrollReveal();
  const s = SKIRMISH[skirmishIdx];
  const r1Sheet = raiderOverride?.r1 || s.r1;
  const r1Frames = raiderOverride?.r1f || s.r1f;
  const r2Sheet = raiderOverride?.r2 || s.r2;
  const r2Frames = raiderOverride?.r2f || s.r2f;

  return (
    <section id="projects" className="projects scroll-reveal" ref={sectionRef}>
      <div className="projects-container">
        <h2 className="projects-title">MY PROJECTS</h2>

        <div className="projects-comms-bar">
          <div
            className="projects-raider"
            onClick={() => {
              setRaiderOverride({ r1: 'Jump', r1f: 11, r2: 'Hurt', r2f: 3 });
              setTimeout(() => setRaiderOverride(null), 700);
            }}
            title="Raider-01 — click to leap!"
          >
            <PixelSprite
              sheet={`/sprites/Raider_1/${r1Sheet}.png`}
              frames={r1Frames}
              duration="0.7s"
              scale={1.32}
            />
          </div>
          <div className="comms-arena-wrap">
            <span key={skirmishIdx} className="fight-spark" style={{ left: '50%', top: '-16px' }}>
              {s.spark}
            </span>
            <SwatDialog
              unit="SWAT_3"
              speaker="COMMS-03"
              mood={hoveredIndexRef.current !== null ? comms.mood : s.mood}
              line={hoveredIndexRef.current !== null ? comms.line : s.line}
              onClick={() => setComms(prev =>
                prev.mood === 'Sadness'
                  ? { mood: 'Special', line: 'Encrypted channel restored!' }
                  : { mood: 'Sadness', line: 'No bugs allowed in this sector...' }
              )}
            />
          </div>
          <div
            className="projects-raider"
            onClick={() => {
              setRaiderOverride({ r1: 'Hurt', r1f: 2, r2: 'Jump', r2f: 7 });
              setTimeout(() => setRaiderOverride(null), 700);
            }}
            title="Raider-02 — click to leap!"
          >
            <PixelSprite
              sheet={`/sprites/Raider_2/${r2Sheet}.png`}
              frames={r2Frames}
              duration="0.65s"
              scale={1.32}
              flip
            />
          </div>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {/* Pixel character grounded on the project cards */}
          <div className={`walking-character ${facingLeft ? 'flipped' : ''}`} ref={characterRef}>
            <div className="character-flip">
              {animState === 'sit' ? (
                <div className="character-sitting-sprite"></div>
              ) : animState === 'jump' ? (
                <div className="character-jump-sprite"></div>
              ) : (
                <div className="character-sprite"></div>
              )}
            </div>
          </div>

          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${bumpedProject === index ? 'ui-bump' : ''}`}
              ref={el => cardsRef.current[index] = el}
              onMouseEnter={() => {
                hoveredIndexRef.current = index;
                setComms({ mood: 'Talk', line: `Inspecting ${project.title}...` });
              }}
              onMouseLeave={() => {
                if (hoveredIndexRef.current === index) {
                  hoveredIndexRef.current = null;
                  setComms({ mood: 'Calm', line: 'Hover any project file to inspect intel.' });
                }
              }}
            >
              {project.image ? (
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="project-image project-image-placeholder">
                  <span className="placeholder-text">{project.title}</span>
                </div>
              )}
              <div className="card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                    onMouseEnter={() => {
                      setComms({ mood: 'Special', line: `Opening ${project.title} source code!` });
                      setRaiderOverride({ r1: 'Attack_1', r1f: 6, r2: 'Hurt', r2f: 3 });
                    }}
                    onMouseLeave={() => setRaiderOverride(null)}
                  >
                    VIEW CODE
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                    onMouseEnter={() => {
                      setComms({ mood: 'Smile', line: `Launching ${project.title} live!` });
                      setRaiderOverride({ r1: 'Hurt', r1f: 2, r2: 'Shot_2', r2f: 4 });
                    }}
                    onMouseLeave={() => setRaiderOverride(null)}
                  >
                    LIVE DEMO
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}