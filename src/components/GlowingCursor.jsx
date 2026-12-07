import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function GlowingCursor() {
  const prefersReduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const finePointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const syncEnabled = () => {
      const shouldEnable = finePointerQuery.matches && !prefersReduced;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.classList.add('has-custom-cursor');
      } else {
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    syncEnabled();

    if (finePointerQuery.addEventListener) {
      finePointerQuery.addEventListener('change', syncEnabled);
    } else {
      finePointerQuery.addListener(syncEnabled);
    }

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (finePointerQuery.removeEventListener) {
        finePointerQuery.removeEventListener('change', syncEnabled);
      } else {
        finePointerQuery.removeListener(syncEnabled);
      }
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const aura = auraRef.current;
    if (!dot || !aura) return undefined;

    let targetX = -100;
    let targetY = -100;
    let auraX = -100;
    let auraY = -100;
    let visible = false;
    let isHoveringInteractive = false;
    let isPressed = false;
    let isLinkedInHover = false;
    let rafId = 0;

    const interactiveSelector =
      'a, button, [role="tab"], [role="button"], input, textarea, select';

    const updateAuraClasses = () => {
      if (!visible) {
        dot.style.opacity = '0';
        aura.style.opacity = '0';
        return;
      }
      dot.style.opacity = '1';
      aura.style.opacity = '1';

      const scale = isPressed ? 0.78 : isHoveringInteractive ? 1.55 : 1;
      aura.style.setProperty('--aura-scale', String(scale));

      if (isLinkedInHover) {
        aura.style.borderColor = 'rgba(10, 102, 194, 0.9)';
        aura.style.backgroundColor = 'rgba(10, 102, 194, 0.18)';
        aura.style.boxShadow = '0 0 28px rgba(10, 102, 194, 0.55)';
      } else if (isHoveringInteractive) {
        aura.style.borderColor = 'rgba(52, 211, 153, 0.85)';
        aura.style.backgroundColor = 'rgba(34, 211, 238, 0.14)';
        aura.style.boxShadow = '0 0 26px rgba(34, 211, 238, 0.45)';
      } else {
        aura.style.borderColor = 'rgba(34, 211, 238, 0.65)';
        aura.style.backgroundColor = 'rgba(34, 211, 238, 0.06)';
        aura.style.boxShadow = '0 0 18px rgba(34, 211, 238, 0.3)';
      }
    };

    const scheduleFrame = () => {
      if (!document.hidden && visible && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      rafId = 0;
      if (!document.hidden && visible) {
        auraX += (targetX - auraX) * 0.2;
        auraY += (targetY - auraY) * 0.2;

        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(var(--aura-scale, 1))`;
        scheduleFrame();
      }
    };

    const handleMouseMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        auraX = targetX;
        auraY = targetY;
        visible = true;
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      const interactiveEl = targetEl ? targetEl.closest(interactiveSelector) : null;
      isHoveringInteractive = Boolean(interactiveEl);
      isLinkedInHover = Boolean(
        interactiveEl &&
          interactiveEl.tagName === 'A' &&
          interactiveEl.getAttribute('href')?.includes('linkedin.com')
      );
      updateAuraClasses();
      scheduleFrame();
    };

    const handleMouseDown = () => {
      isPressed = true;
      updateAuraClasses();
    };

    const handleMouseUp = () => {
      isPressed = false;
      updateAuraClasses();
    };

    const handleMouseLeave = () => {
      visible = false;
      updateAuraClasses();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        visible = false;
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        updateAuraClasses();
      } else {
        scheduleFrame();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Soft Glowing Aura Ring */}
      <div
        ref={auraRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border-2 opacity-0 transition-[opacity,border-color,background-color,box-shadow] duration-150 will-change-transform"
      />
      {/* Crisp Center Reticle Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-cyan-400 opacity-0 shadow-[0_0_12px_rgba(34,211,238,0.95)] transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}

