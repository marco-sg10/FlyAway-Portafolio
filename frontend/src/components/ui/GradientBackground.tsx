import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from 'motion/react';
import { cn } from '../../lib/cn';

type GradientBackgroundProps = HTMLMotionProps<'div'> & {
  transition?: Transition;
};

/**
 * Adaptación del Gradient Background de Animate UI:
 * degradado animado para héroes y paneles.
 */
export function GradientBackground({
  className,
  transition = { duration: 18, ease: 'easeInOut', repeat: Infinity },
  ...props
}: GradientBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const playing = inView && !reduce;

  return (
    <motion.div
      ref={ref}
      data-slot="gradient-background"
      className={cn(
        'size-full bg-[length:400%_400%] bg-gradient-to-br from-[#063554] via-[#0f7aa8] to-[#1ec8b8]',
        className,
      )}
      animate={{
        backgroundPosition: playing
          ? ['0% 50%', '100% 50%', '0% 50%']
          : '0% 50%',
      }}
      transition={playing ? transition : { duration: 0 }}
      {...props}
    />
  );
}
