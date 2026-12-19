import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Img } from '../components/Img'
import { Lines, Unveil } from '../components/Motion'

const columns = [
  [
    { img: 'g5', alt: 'A young fiddle-leaf fig in a woven basket', cap: 'Studio plants' },
    { img: 'g3', alt: 'Dark arrangement of roses, protea and anemones', cap: 'Winter commission' },
  ],
  [
    { img: 'g1', alt: 'Buckets of fresh stems outside the shop window', cap: 'Market morning' },
    { img: 'g2', alt: 'A single pink lily stem against a grey wall', cap: 'One stem' },
    { img: 'g6', alt: 'A pink tulip on a pale pink ground', cap: 'Tulip, late March' },
  ],
  [
    { img: 'g7', alt: 'A bouquet of white roses wrapped in kraft paper', cap: 'Wedding, June' },
    { img: 'g4', alt: 'Peach dahlias in full bloom', cap: 'Garden dahlias' },
    { img: 'g8', alt: 'A red rose with dew on its petals', cap: 'After rain' },
  ],
]

const speeds = [-60, 70, -30]

export function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const reducePref = useReducedMotion()
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setNarrow(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const reduce = reducePref || narrow
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y0 = useTransform(scrollYProgress, [0, 1], [-speeds[0], speeds[0]])
  const y1 = useTransform(scrollYProgress, [0, 1], [-speeds[1], speeds[1]])
  const y2 = useTransform(scrollYProgress, [0, 1], [-speeds[2], speeds[2]])
  const ys = [y0, y1, y2]

  return (
    <section className="gallery" aria-labelledby="gallery-title" ref={ref}>
      <header className="gallery__head">
        <Lines id="gallery-title" className="gallery__title" lines={['From the', 'workroom']} />
        <p className="gallery__note">Notes from the bench, the market and the garden behind the shop.</p>
      </header>
      <div className="gallery__cols">
        {columns.map((col, ci) => (
          <motion.div className={`gallery__col gallery__col--${ci + 1}`} key={ci} style={{ y: reduce ? 0 : ys[ci] }}>
            {col.map((g, gi) => (
              <figure className="gallery__item" key={g.img}>
                <Unveil delay={gi * 0.08}>
                  <Img name={g.img} alt={g.alt} sizes="(max-width: 768px) 46vw, 30vw" />
                </Unveil>
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
