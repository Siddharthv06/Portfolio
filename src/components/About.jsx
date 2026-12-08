import React, { useState, useEffect, useRef } from "react";
import "./About.css";
import useScrollReveal from '../hooks/useScrollReveal';
import { PixelSprite } from './Sprite';

const DUEL_PHASES = [
    { name: 'approach', g1: 'Run', g1f: 10, g2: 'Run', g2f: 10, ms: 850, spark: null },
    { name: 'clash', g1: 'Shot', g1f: 4, g2: 'Attack_1', g2f: 6, ms: 700, spark: 'CLANG!' },
    { name: 'counter', g1: 'Hurt', g1f: 5, g2: 'Attack_2', g2f: 4, ms: 650, spark: 'POW!' },
    { name: 'dodge', g1: 'Jump', g1f: 10, g2: 'Jump', g2f: 10, ms: 780, spark: 'DODGE!' },
];

export default function About() {
    const sectionRef = useScrollReveal();
    const statsRef = useRef(null);
    const cardRefs = useRef([]);
    const jumpTimerRef = useRef(null);
    const [phaseIdx, setPhaseIdx] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [bumpedCard, setBumpedCard] = useState(null);
    const [rippleCard, setRippleCard] = useState(null);
    const [g1Target, setG1Target] = useState({ x: null, y: 0, flip: false, jumping: false, jumpKey: 0 });
    const [detailReact, setDetailReact] = useState(false);

    useEffect(() => {
        if (hoveredCard !== null) return undefined;
        const p = DUEL_PHASES[phaseIdx];
        const t = setTimeout(() => setPhaseIdx(i => (i + 1) % DUEL_PHASES.length), p.ms);
        return () => clearTimeout(t);
    }, [phaseIdx, hoveredCard]);

    useEffect(() => () => clearTimeout(jumpTimerRef.current), []);

    const phase = DUEL_PHASES[phaseIdx];

    const handleCardEnter = (idx) => {
        setHoveredCard(idx);
        const card = cardRefs.current[idx];
        const container = statsRef.current;
        if (card && container) {
            const tx = card.offsetLeft + card.offsetWidth / 2 - 64;
            const ty = container.offsetHeight - card.offsetTop;
            setG1Target(prev => ({
                x: tx,
                y: ty,
                flip: prev.x !== null ? tx < prev.x : false,
                jumping: true,
                jumpKey: prev.jumpKey + 1,
            }));
            clearTimeout(jumpTimerRef.current);
            // Impact at ~80% of 700ms parabolic jump
            jumpTimerRef.current = setTimeout(() => {
                setG1Target(prev => ({ ...prev, jumping: false }));
                setBumpedCard(idx);
                setRippleCard(idx);
                setTimeout(() => setBumpedCard(c => (c === idx ? null : c)), 360);
                setTimeout(() => setRippleCard(c => (c === idx ? null : c)), 320);
            }, 560);
        }
    };

    const handleStatsLeave = () => {
        setHoveredCard(null);
        setG1Target(prev => ({ ...prev, x: null, y: 0, flip: false, jumping: false }));
    };

    const stats = [
        { num: '20+', label: 'PROJECTS' },
        { num: '98%', label: 'AI ACCURACY' },
        { num: '10+', label: 'TECHNOLOGIES' },
        { num: '3+', label: 'YEARS CODING' },
    ];

    return (
        <section id="about" className="about-container scroll-reveal" ref={sectionRef}>
            <h2 className="about-title">ABOUT ME</h2>

            <div className="about-content">
                <div className="about-columns">
                    <div className="about-left">
                        <p className="about-intro">
                            I'm a Full Stack Developer and AI Engineer who thrives at the
                            intersection of clean code and creative problem-solving.
                        </p>
                        <p className="about-intro about-intro-secondary">
                            I build things that work beautifully — from machine learning models
                            with 98% accuracy to pixel-perfect user interfaces. If it can be
                            coded, I'll ship it.
                        </p>
                    </div>

                    <div
                        className="about-right"
                        onMouseEnter={() => setDetailReact(true)}
                        onMouseLeave={() => setDetailReact(false)}
                    >
                        <div className="about-detail">
                            <span className="detail-icon">▸</span>
                            <div>
                                <span className="detail-label">STACK</span>
                                <span className="detail-value">React, FastAPI, NextJS, Flutter, Python</span>
                            </div>
                        </div>
                        <div className="about-detail">
                            <span className="detail-icon">▸</span>
                            <div>
                                <span className="detail-label">AI / ML</span>
                                <span className="detail-value">TensorFlow, Keras, OpenCV, PyTorch</span>
                            </div>
                        </div>
                        <div className="about-detail">
                            <span className="detail-icon">▸</span>
                            <div>
                                <span className="detail-label">DEPLOY</span>
                                <span className="detail-value">AWS, Docker, CI/CD</span>
                            </div>
                        </div>
                        <div className="about-detail">
                            <span className="detail-icon">▸</span>
                            <div>
                                <span className="detail-label">MOTTO</span>
                                <span className="detail-value">Always learning, Adaptibility is key</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="about-stats" ref={statsRef} onMouseLeave={handleStatsLeave}>
                    <div
                        className={`about-fighter about-fighter-left ${hoveredCard !== null ? 'on-card' : `phase-${phase.name}`}`}
                        style={g1Target.x !== null ? { left: `${g1Target.x}px`, bottom: `${g1Target.y}px` } : undefined}
                        onClick={() => setPhaseIdx(1)}
                        title="Gangster-01 — click to clash!"
                    >
                        <div key={g1Target.jumpKey} className={`about-arc ${g1Target.jumping ? 'jumping' : ''}`}>
                            <PixelSprite
                                sheet={`/sprites/Gangsters_1/${g1Target.jumping ? 'Jump' : hoveredCard !== null ? 'Idle_2' : phase.g1}.png`}
                                frames={g1Target.jumping ? 10 : hoveredCard !== null ? 11 : phase.g1f}
                                duration="0.7s"
                                scale={1.35}
                                flip={g1Target.flip}
                            />
                        </div>
                    </div>

                    {hoveredCard === null && phase.spark && (
                        <span key={`${phaseIdx}-${phase.spark}`} className="fight-spark" style={{ left: '50%', top: '-46px' }}>
                            {phase.spark}
                        </span>
                    )}

                    <div
                        className={`about-fighter about-fighter-right ${hoveredCard !== null ? 'on-card' : `phase-${phase.name}`}`}
                        onClick={() => setPhaseIdx(2)}
                        title="Gangster-02 — click to counter!"
                    >
                        <div className="about-arc">
                            <PixelSprite
                                sheet={`/sprites/Gangsters_2/${detailReact ? 'Attack_1' : hoveredCard !== null ? 'Idle_2' : phase.g2}.png`}
                                frames={detailReact ? 6 : hoveredCard !== null ? 13 : phase.g2f}
                                duration="0.7s"
                                scale={1.35}
                                flip
                            />
                        </div>
                    </div>

                    {stats.map((s, idx) => (
                        <div
                            key={s.label}
                            ref={el => cardRefs.current[idx] = el}
                            className={`stat-card ${
                                bumpedCard === idx || (hoveredCard === null && phase.name === 'clash' && (idx === 1 || idx === 2))
                                    ? 'ui-bump'
                                    : rippleCard !== null && Math.abs(rippleCard - idx) === 1
                                        ? 'ui-ripple'
                                        : ''
                            }`}
                            onMouseEnter={() => handleCardEnter(idx)}
                        >
                            <span className="stat-number">{s.num}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
