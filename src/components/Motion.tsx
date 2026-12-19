import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

/** Headline split into lines that rise from behind a mask, one after another. */
export function Lines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  onLoad = false,
  id,
}: {
  id?: string
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  onLoad?: boolean
}) {
  const reduce = useReducedMotion()
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }
  return (
    <Tag className={className} id={id}>
      <motion.span className="lines" initial={reduce ? 'show' : 'hide'} {...trigger} transition={{ staggerChildren: 0.09, delayChildren: delay }}>
        {lines.map((line, i) => (
          <span className="line-mask" key={i}>
            <motion.span
              className="line"
              variants={{ hide: { y: '108%' }, show: { y: '0%' } }}
              transition={{ duration: 1.1, ease }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Fades content in once, with an optional stagger for its direct motion children. */
export function Fade({
  children,
  className,
  delay = 0,
  y = 18,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li'
}) {
  const reduce = useReducedMotion()
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Tag>
  )
}

/** Image that is uncovered from the bottom edge while it settles from a slight zoom. */
export function Unveil({
  children,
  className,
  delay = 0,
  onLoad = false,
  parallax = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
  onLoad?: boolean
  parallax?: number
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const y = useParallax(ref, reduce ? 0 : parallax)
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
  return (
    <motion.div
      ref={ref}
      className={`unveil ${className ?? ''}`}
      initial={reduce ? 'show' : 'hide'}
      {...trigger}
      variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
      transition={{ duration: 1.4, ease, delay }}
    >
      <motion.div
        className="unveil-inner"
        style={{ y }}
        variants={{ hide: { scale: 1.18 }, show: { scale: parallax ? 1.12 : 1 } }}
        transition={{ duration: 1.8, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Vertical drift tied to the element's passage through the viewport. */
export function useParallax(ref: React.RefObject<HTMLElement | null>, distance: number): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return useTransform(scrollYProgress, [0, 1], [-distance, distance])
}
