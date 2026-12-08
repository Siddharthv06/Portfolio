import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import './Hero.css';

const Lanyard = lazy(() => import('./Lanyard'));

// Typewriter effect for role text
function TypewriterText() {
    const roles = [
        'Software Developer',
        'AI Engineer',
        'Backend Developer',
        'Full Stack Developer'
    ];
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (!isDeleting && text === currentRole) {
            // Pause at full text
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && text === '') {
            // Move to next role
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            const speed = isDeleting ? 40 : 80;
            timeout = setTimeout(() => {
                setText(currentRole.substring(0, text.length + (isDeleting ? -1 : 1)));
            }, speed);
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex]);

    return (
        <span className="typewriter-text">
            {text}<span className="typewriter-cursor">_</span>
        </span>
    );
}

export default function Hero() {
    const [slimePos, setSlimePos] = useState({ x: 0, y: 0, ready: false });
    const [showHireModal, setShowHireModal] = useState(false);
    const [bumpedBtn, setBumpedBtn] = useState(null);
    const [showLanyard, setShowLanyard] = useState(false);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' && window.innerWidth <= 768
    );
    const [isJumping, setIsJumping] = useState(false);
    const [facingLeft, setFacingLeft] = useState(false);
    const [jumpKey, setJumpKey] = useState(0);
    const activeButtonRef = useRef(0);
    const jumpTimerRef = useRef(null);
    const bumpTimerRef = useRef(null);
    const buttonsRef = useRef([]);
    const heroRef = useRef(null);

    // Position slime centered and flush on top of a button
    const moveSlimeToButton = (index, animate = true) => {
        const btn = buttonsRef.current[index];
        const container = btn?.parentElement;
        if (!btn || !container) return;

        const x = btn.offsetLeft + btn.offsetWidth / 2;
        const y = container.offsetHeight - btn.offsetTop;

        activeButtonRef.current = index;
        setSlimePos(prev => {
            if (animate && prev.ready && Math.abs(x - prev.x) > 1) {
                setFacingLeft(x < prev.x);
            }
            return { x, y, ready: true };
        });

        if (!animate) return;

        setJumpKey(k => k + 1);
        setIsJumping(true);
        clearTimeout(jumpTimerRef.current);
        clearTimeout(bumpTimerRef.current);
        bumpTimerRef.current = setTimeout(() => {
            setBumpedBtn(index);
            setTimeout(() => setBumpedBtn(b => (b === index ? null : b)), 340);
        }, 590);
        jumpTimerRef.current = setTimeout(() => setIsJumping(false), 750);
    };

    // Snap onto first button on mount, defer heavy Three.js Lanyard until after first paint
    useEffect(() => {
        moveSlimeToButton(0, false);
        const idleId = window.requestIdleCallback
            ? window.requestIdleCallback(() => setShowLanyard(true), { timeout: 250 })
            : setTimeout(() => setShowLanyard(true), 120);
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
            moveSlimeToButton(activeButtonRef.current, false);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            if (window.cancelIdleCallback) window.cancelIdleCallback(idleId);
            else clearTimeout(idleId);
            clearTimeout(jumpTimerRef.current);
            clearTimeout(bumpTimerRef.current);
        };
    }, []);

    return (
        <section id="hero" className="hero" ref={heroRef}>
            <div className="hero-content">
                <span className="hero-greeting">HELLO WORLD, I'M</span>
                <h1>SIDDHARTH<span className="hero-dot">.</span></h1>
                <div className="hero-role">
                    <TypewriterText />
                </div>
                <p className="hero-tagline">
                    Turning Ideas into Digital Reality
                </p>

                <div className="hero-buttons">
                    {/* Slime sits on top of buttons */}
                    <div
                        className={`slime-container ${facingLeft ? 'facing-left' : ''}`}
                        style={{
                            left: `${slimePos.x}px`,
                            bottom: `${slimePos.y}px`,
                            opacity: slimePos.ready ? 1 : 0,
                            transition: slimePos.ready
                                ? 'left 0.52s cubic-bezier(0.32, 0, 0.25, 1) 0.1s, bottom 0.52s cubic-bezier(0.32, 0, 0.25, 1) 0.1s'
                                : 'none'
                        }}
                    >
                        <div key={jumpKey} className={`slime-arc ${isJumping ? 'jumping' : ''}`}>
                            <div className="slime"></div>
                        </div>
                    </div>
                    <a
                        ref={el => buttonsRef.current[0] = el}
                        href="#"
                        className={`hero-btn ${bumpedBtn === 0 ? 'ui-bump' : ''}`}
                        onMouseEnter={() => moveSlimeToButton(0)}
                        onClick={(e) => {
                            e.preventDefault();
                            setShowHireModal(true);
                        }}
                    >
                        HIRE ME
                    </a>
                    <a
                        ref={el => buttonsRef.current[1] = el}
                        href="/Resume.pdf"
                        className={`hero-btn secondary ${bumpedBtn === 1 ? 'ui-bump' : ''}`}
                        onMouseEnter={() => moveSlimeToButton(1)}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        VIEW RESUME
                    </a>
                </div>

                <div className="hero-scroll-hint">
                    <span className="scroll-arrow">▼</span>
                    <span className="scroll-text">SCROLL DOWN</span>
                </div>
            </div>

            <div className="hero-lanyard">
                {showLanyard && (
                    <Suspense fallback={null}>
                        <Lanyard
                            frontImage="/portrait/face.png"
                            backImage="/portrait/face.png"
                            imageFit="badge"
                            cardColor="#1e1b18"
                            finish="glossy"
                            cornerRadius={0.22}
                            anchor={isMobile ? 'center' : 'right'}
                            size={isMobile ? 0.56 : 0.52}
                            strapLength={0.34}
                            strapColor="#1e1b18"
                            metal="silver"
                            breeze={0.45}
                            damping={0.45}
                            elasticity={0.6}
                        />
                    </Suspense>
                )}
                <span className="lanyard-hint">DRAG • THROW • CLICK TO FLIP</span>
            </div>

            {showHireModal && (
                <div className="hire-modal-overlay" onClick={() => setShowHireModal(false)}>
                    <div className="hire-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="hire-modal-close" onClick={() => setShowHireModal(false)}>✕</button>
                        <h3 className="hire-modal-title">LET'S WORK TOGETHER</h3>
                        <div className="hire-modal-contact">
                            <a href="tel:+919422551667" className="hire-modal-phone">
                                <i className="fas fa-phone"></i>
                                +91 9422551667
                            </a>
                            <a href="mailto:siddharthv210106@gmail.com" className="hire-modal-email">
                                <i className="fas fa-envelope"></i>
                                siddharthv210106@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
