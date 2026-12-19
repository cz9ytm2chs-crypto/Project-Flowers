import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Fade, Lines } from '../components/Motion'

const hours = [
  ['Tuesday – Friday', '9:00 – 19:00'],
  ['Saturday', '8:00 – 18:00'],
  ['Sunday', '9:00 – 14:00'],
  ['Monday', 'Closed, we are at the market'],
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const markY = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer className="contact" id="visit" ref={ref} aria-labelledby="contact-title">
      <div className="contact__top">
        <Lines id="contact-title" className="contact__title" lines={['Visit the', 'atelier']} />
        <Fade className="contact__lede" delay={0.15}>
          <p>Order by phone or message before 11:00 for same-day delivery in the city. Or come in and choose your stems at the bench.</p>
        </Fade>
      </div>

      <div className="contact__grid">
        <Fade className="contact__block">
          <h3>Address</h3>
          <address>
            27 Linden Lane
            <br />
            Old Town
          </address>
        </Fade>
        <Fade className="contact__block" delay={0.08}>
          <h3>Orders</h3>
          <a className="ulink" href="tel:+15550142290">+1 (555) 014-2290</a>
          <a className="ulink" href="mailto:hello@maisonsauge.example">hello@maisonsauge.example</a>
        </Fade>
        <Fade className="contact__block" delay={0.16}>
          <h3>Hours</h3>
          <table className="hours">
            <tbody>
              {hours.map(([d, t]) => (
                <tr key={d}>
                  <th scope="row">{d}</th>
                  <td>{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Fade>
        <Fade className="contact__block" delay={0.24}>
          <h3>Follow</h3>
          <a className="ulink" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="ulink" href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
            Pinterest <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Fade>
      </div>

      <div className="contact__base">
        <p>© 2026 Maison Sauge. Photographs from Unsplash.</p>
        <a href="#top" className="ulink">Back to top</a>
      </div>

      <div className="wordmark" aria-hidden="true">
        <motion.span style={{ y: reduce ? 0 : markY }}>Maison Sauge</motion.span>
      </div>
    </footer>
  )
}
