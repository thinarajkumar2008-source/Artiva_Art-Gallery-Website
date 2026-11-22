import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Sparkles, Eye, EyeOff } from 'lucide-react';

/**
 * Interactive 3D Chinese Imperial Dragon
 * 
 * - Intelligent mouse cursor tracking with smooth linear interpolation (lerp)
 * - Trailing delay so the dragon swims gracefully behind the pointer
 * - Sinuous serpentine undulating swim movement
 * - Dynamic heading angle with smooth rotation toward movement direction
 * - Golden celestial particle system emitting starry dust
 * - Idle breathing / hovering animation when cursor stops
 * - Pointer-events: none ensures zero interference with clickable elements
 * - Responsive: Desktop cursor tracking, Mobile floating ambient orbit
 * - Respects prefers-reduced-motion
 */
const InteractiveDragon = () => {
  const canvasRef = useRef(null);
  const dragonRef = useRef(null);
  const [isEnabled, setIsEnabled] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Position and movement physics state
  const physics = useRef({
    x: window.innerWidth * 0.7,
    y: window.innerHeight * 0.35,
    targetX: window.innerWidth * 0.7,
    targetY: window.innerHeight * 0.35,
    vx: 0,
    vy: 0,
    angle: 0,
    targetAngle: 0,
    scale: 1,
    isIdle: true,
    lastMoveTime: Date.now(),
    particles: []
  });

  // Check reduced motion & mobile screen
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);
    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Mouse / Touch tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Offset slightly to the left/behind the cursor so it guides the user
      physics.current.targetX = e.clientX + 60;
      physics.current.targetY = e.clientY - 40;
      physics.current.isIdle = false;
      physics.current.lastMoveTime = Date.now();
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        physics.current.targetX = e.touches[0].clientX + 40;
        physics.current.targetY = e.touches[0].clientY - 40;
        physics.current.isIdle = false;
        physics.current.lastMoveTime = Date.now();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Canvas particle trail & dragon transform loop
  useEffect(() => {
    if (!isEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let startTime = performance.now();

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle colors: Royal Gold, Champagne Gold, Electric Lavender, Soft Blush
    const particleColors = [
      'rgba(215, 183, 120, ', // Champagne gold
      'rgba(255, 209, 102, ', // Royal warm gold
      'rgba(173, 131, 255, ', // Electric lavender
      'rgba(255, 107, 154, ', // Pink reflection
      'rgba(255, 251, 245, '  // Ivory sparkle
    ];

    const loop = (currentTime) => {
      const elapsed = (currentTime - startTime) * 0.001;
      const state = physics.current;

      // Check if mouse stopped moving (> 200ms)
      if (Date.now() - state.lastMoveTime > 200) {
        state.isIdle = true;
      }

      // If mobile or reduced motion or idle, apply graceful autonomous ambient swimming
      if (isMobile || isReducedMotion || state.isIdle) {
        const t = elapsed * 0.8;
        // Figure-eight / celestial loop when idle
        const idleX = window.innerWidth * 0.72 + Math.cos(t) * 90;
        const idleY = window.innerHeight * 0.35 + Math.sin(t * 2) * 45;
        
        state.targetX += (idleX - state.targetX) * 0.03;
        state.targetY += (idleY - state.targetY) * 0.03;
      }

      // Smooth position interpolation (LERP)
      const lerpFactor = isMobile ? 0.03 : 0.048;
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      state.vx = dx * lerpFactor;
      state.vy = dy * lerpFactor;
      state.x += state.vx;
      state.y += state.vy;

      const dist = Math.hypot(dx, dy);
      const speed = Math.min(dist * 0.012, 1.2);

      // Angle calculation towards movement vector
      if (dist > 3) {
        const rawAngle = Math.atan2(dy, dx);
        // Shortest angle difference wrap
        let angleDiff = rawAngle - state.angle;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        state.angle += angleDiff * 0.06;
      }

      // Sinuous S-curve undulation (swimming wave)
      const swimFrequency = state.isIdle ? 2.0 : 3.8 + speed * 2;
      const swimAmplitude = state.isIdle ? 0.06 : 0.14;
      const undulation = Math.sin(elapsed * swimFrequency) * swimAmplitude;
      const displayAngle = state.angle + undulation;

      // Dynamic scale with speed stretch
      const baseScale = isMobile ? 0.65 : 0.95;
      const dynamicScale = baseScale * (1 + Math.sin(elapsed * 1.5) * 0.02);
      
      // Determine flip if moving left
      const isFacingLeft = Math.cos(state.angle) < -0.15;
      const flipY = isFacingLeft ? -1 : 1;

      // Update DOM transform for the dragon image container
      if (dragonRef.current) {
        dragonRef.current.style.transform = `
          translate3d(${state.x}px, ${state.y}px, 0)
          translate(-50%, -50%)
          rotate(${displayAngle}rad)
          scale(${dynamicScale}, ${dynamicScale * flipY})
        `;
      }

      // Emit starry stardust particles
      if (Math.random() < (state.isIdle ? 0.25 : 0.75)) {
        const particleAngle = displayAngle + Math.PI + (Math.random() - 0.5) * 0.8;
        const pSpeed = 1 + Math.random() * 2.5;
        state.particles.push({
          x: state.x - Math.cos(displayAngle) * 60 + (Math.random() - 0.5) * 20,
          y: state.y - Math.sin(displayAngle) * 60 + (Math.random() - 0.5) * 20,
          vx: Math.cos(particleAngle) * pSpeed,
          vy: Math.sin(particleAngle) * pSpeed - 0.4,
          size: 1.5 + Math.random() * 3.5,
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
          alpha: 0.9,
          decay: 0.015 + Math.random() * 0.02,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1
        });
      }

      // Render Canvas Particles
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += p.spin;

        if (p.alpha <= 0) {
          state.particles.splice(i, 1);
          continue;
        }

        // Draw glittering star / diamond sparkle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color + p.alpha + ')';
        ctx.shadowColor = 'rgba(215, 183, 120, 0.7)';
        ctx.shadowBlur = 6;

        // 4-pointed sparkle diamond
        const s = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.6);
        ctx.lineTo(s * 0.6, 0);
        ctx.moveTo(0, s * 1.6);
        ctx.lineTo(-s * 0.6, 0);
        ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isEnabled, isMobile, isReducedMotion]);

  return (
    <>
      {/* Background Celestial Particle Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 14,
          opacity: isEnabled ? 0.85 : 0,
          transition: 'opacity 0.4s ease'
        }}
        aria-hidden="true"
      />

      {/* Floating 3D Chinese Imperial Dragon */}
      {isEnabled && (
        <div
          ref={dragonRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '260px',
            height: '260px',
            pointerEvents: 'none',
            zIndex: 15,
            willChange: 'transform',
            transformOrigin: '50% 50%',
            transition: 'opacity 0.5s ease',
            filter: 'drop-shadow(0 8px 24px rgba(215, 183, 120, 0.45)) drop-shadow(0 0 45px rgba(108, 43, 217, 0.35))'
          }}
          aria-hidden="true"
        >
          {/* Subtle Celestial Aura Glow Disc */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '180px',
              height: '180px',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 209, 102, 0.25) 0%, rgba(108, 43, 217, 0.18) 50%, transparent 75%)',
              filter: 'blur(12px)',
              pointerEvents: 'none'
            }}
          />

          {/* Dragon Image Asset */}
          <img
            src="/images/chinese-dragon.png"
            alt="ARTIVA 3D Golden Imperial Dragon"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              userSelect: 'none',
              WebkitUserDrag: 'none'
            }}
          />
        </div>
      )}

      {/* Dragon Status / Control Pill (Fixed in Bottom-Right Corner) */}
      <aside
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          background: 'rgba(33, 20, 47, 0.82)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(215, 183, 120, 0.4)',
          borderRadius: '30px',
          padding: '0.4rem 0.85rem',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.22)',
          color: '#FFFBF5',
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'all 0.25s ease'
        }}
        onClick={() => setIsEnabled(!isEnabled)}
        title={isEnabled ? 'Click to pause Imperial Dragon companion' : 'Click to summon Imperial Dragon companion'}
        aria-label="Toggle Imperial Dragon companion"
      >
        <Sparkles size={13} color="var(--champagne-gold)" />
        <span style={{ display: isMobile ? 'none' : 'inline' }}>Imperial Dragon</span>
        <span style={{ color: isEnabled ? '#8BE0C4' : '#FF6B9A', fontSize: '0.7rem' }}>
          {isEnabled ? 'Active' : 'Paused'}
        </span>
        <button
          type="button"
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center'
          }}
          aria-label={isEnabled ? 'Hide dragon' : 'Show dragon'}
        >
          {isEnabled ? <Eye size={12} /> : <EyeOff size={12} />}
        </button>
      </aside>
    </>
  );
};

export default InteractiveDragon;
