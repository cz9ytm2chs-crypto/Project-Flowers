import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Img } from '../components/Img'
import { Lines, Unveil } from '../components/Motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90])

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero__title-wrap" style={{ y: titleY }}>
        <Lines
          as="h1"
          className="hero__title"
          onLoad
          delay={0.35}
          lines={['Flowers cut', 'at dawn,', 'arranged', 'by noon.']}
        />
      </motion.div>

      <Unveil className="hero__image arch" onLoad delay={0.15} parallax={40}>
        <Img name="hero" eager alt="Hand-tied bouquet of garden roses, astrantia and eucalyptus" sizes="(max-width: 768px) 88vw, 38vw" />
      </Unveil>

      <motion.figcaption
        className="hero__caption"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        Garden roses, astrantia and eucalyptus from this week's market.
      </motion.figcaption>

      <motion.div
        className="hero__aside"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero__lede">
          Maison Sauge is a small atelier composing seasonal bouquets from local growers and our own walled garden.
        </p>
        <div className="hero__ctas">
          <a href="#collection" className="btn btn--solid">
            <span>Explore collection</span>
          </a>
          <a href="#visit" className="btn btn--line">
            <span>Order a bouquet</span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
