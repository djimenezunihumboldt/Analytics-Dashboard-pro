import { useCallback } from 'react';

export function useAnimations() {
  const fadeIn = useCallback({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] }
  }, []);

  const slideIn = useCallback({
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] }
  }, []);

  const scaleIn = useCallback({
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] }
  }, []);

  const staggerContainer = useCallback({
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }, []);

  return { fadeIn, slideIn, scaleIn, staggerContainer };
}