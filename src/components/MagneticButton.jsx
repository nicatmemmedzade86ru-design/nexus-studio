import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  as = 'div',
  strength = 0.3,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isNear, setIsNear] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const dist = Math.sqrt(x * x + y * y);
    const maxDist = 150;

    if (dist < maxDist) {
      const factor = (1 - dist / maxDist) * strength;
      setOffset({ x: x * factor, y: y * factor });
      setIsNear(true);
    } else {
      setOffset({ x: 0, y: 0 });
      setIsNear(false);
    }
  }, [strength]);

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setIsNear(false);
  }, []);

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ position: 'relative' }}
      {...props}
    >
      <motion.span
        className="block"
        animate={{
          x: offset.x,
          y: offset.y,
        }}
        transition={{
          type: 'spring',
          stiffness: 250,
          damping: 18,
          mass: 0.3,
        }}
      >
        {children}
      </motion.span>
    </Component>
  );
}
