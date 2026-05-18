import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * AnimatedSection — Prompt 12
 * Scroll-triggered section reveal with stagger support.
 * direction: 'up' | 'down' | 'left' | 'right' | 'none'
 */
const directionMap = {
  up:    { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -32 }, visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0 } },
  none:  { hidden: { opacity: 0 }, visible: { opacity: 1 } },
};

const containerVariants = (stagger = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
});

const AnimatedSection = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  stagger = 0,
  className = '',
  threshold = 0.1,
  as: Tag = 'div',
}) => {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });

  const variants = directionMap[direction] ?? directionMap.up;
  const Comp = stagger > 0 ? motion[Tag] ?? motion.div : motion[Tag] ?? motion.div;

  if (stagger > 0) {
    return (
      <Comp
        ref={ref}
        variants={containerVariants(stagger)}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className={className}
      >
        {React.Children.map(children, (child, i) =>
          child ? (
            <motion.div
              key={i}
              variants={variants}
              transition={{ duration, ease: [0.16, 1, 0.3, 1], delay: i * stagger + delay }}
            >
              {child}
            </motion.div>
          ) : null
        )}
      </Comp>
    );
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
export { AnimatedSection };
