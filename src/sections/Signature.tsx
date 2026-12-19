import { motion } from 'motion/react'
import { Img } from '../components/Img'
import { Fade, Lines, Unveil } from '../components/Motion'

const steps = [
  { t: 'Tell us who it is for', d: 'A name, an occasion, a colour they wear often. Ten minutes on the phone or a few lines by message.' },
  { t: 'We sketch with the season', d: 'You get a photo of the stems we chose the morning before, and can change anything.' },
  { t: 'Delivered by hand', d: 'Wrapped in paper and cotton ribbon, carried to the door anywhere in the city.' },
]

export function Signature() {
  return (
    <section className="signature" id="bespoke" aria-labelledby="signature-title">
      <div className="signature__inner">
        <div className="signature__text">
          <Lines id="signature-title" className="signature__title" lines={['Made for one', 'person,', 'on one day.']} />
          <ol className="steps">
            {steps.map((s, i) => (
              <motion.li
                key={s.t}
                className="steps__item"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 * i }}
              >
                <span className="steps__n" aria-hidden="true">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </motion.li>
            ))}
          </ol>
          <Fade delay={0.3}>
            <a href="#visit" className="btn btn--ivory">
              <span>Commission a bouquet</span>
            </a>
            <p className="signature__price">From €90, ready in two days.</p>
          </Fade>
        </div>
        <Unveil className="signature__image arch" parallax={50}>
          <Img name="sig" alt="A hand holding a wrapped bouquet with a sunflower and dried grasses" sizes="(max-width: 768px) 90vw, 40vw" />
        </Unveil>
      </div>
    </section>
  )
}
