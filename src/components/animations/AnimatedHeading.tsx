import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AnimatedHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AnimatedHeading({
  lines,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: AnimatedHeadingProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <motion.div
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.05 },
          })}
    >
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={index} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block will-change-transform"
              variants={{
                hidden: { y: '42%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.65,
                    delay: delay + index * 0.08,
                    ease: EDITORIAL_EASE,
                  },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
