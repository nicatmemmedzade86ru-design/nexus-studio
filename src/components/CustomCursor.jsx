import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import useIsMobile from '../hooks/useIsMobile';

const CLICKABLE_SELECTORS = [
  'a', 'button', 'input', 'textarea', 'select', 'label',
  '[role="button"]', '[role="tab"]', '[role="menuitem"]',
  '.cursor-pointer', '.card-glow',
];

export default function CustomCursor() {
  const isMobile = useIsMobile();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('CLICK');
  const rafRef = useRef(null);

  const getClickableElement = useCallback((target) => {
    for (const sel of CLICKABLE_SELECTORS) {
      const el = sel.startsWith('.')
        ? target.closest(sel)
        : target.closest(sel);
      if (el) return el;
    }
    return null;
  }, []);

  const updateCursor = useCallback((e) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setPos({ x: e.clientX, y: e.clientY });
    });
  }, []);

  const checkHover = useCallback((e) => {
    const target = e.target;
    const el = getClickableElement(target);

    if (el) {
      const tag = el.tagName?.toLowerCase();
      const role = el.getAttribute?.('role')?.toLowerCase();

      if (tag === 'a' || tag === 'button' || role === 'button' || role === 'tab') {
        const text = el.textContent?.trim()?.slice(0, 10) || 'CLICK';
        setHoverLabel(text.length > 6 ? 'CLICK' : text.toUpperCase());
        setIsHovering(true);
        return;
      }

      // Card elements
      const cardTitle = target.closest('[class*="card"]')?.querySelector('h3')?.textContent?.trim();
      if (cardTitle) {
        setHoverLabel('VIEW');
        setIsHovering(true);
        return;
      }

      setHoverLabel('CLICK');
      setIsHovering(true);
    } else {
      setIsHovering(false);
    }
  }, [getClickableElement]);

  useEffect(() => {
    if (isMobile) return;
    setIsVisible(true);
    document.body.style.cursor = 'none';

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', checkHover);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', checkHover);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, updateCursor, checkHover]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: pos.x - 16,
          y: pos.y - 16,
          width: isHovering ? 96 : 32,
          height: isHovering ? 96 : 32,
          borderRadius: '50%',
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
        style={{
          background: isHovering
            ? 'rgba(0, 82, 255, 0.12)'
            : 'rgba(255, 255, 255, 0.04)',
          border: isHovering
            ? '1px solid rgba(0, 82, 255, 0.3)'
            : '1px solid rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(4px)',
        }}
      >
        {isHovering && (
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold tracking-[0.15em] text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {hoverLabel}
          </motion.span>
        )}
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-1.5 h-1.5 rounded-full bg-white/80"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 0.8,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.1 }}
      />
    </>
  );
}
