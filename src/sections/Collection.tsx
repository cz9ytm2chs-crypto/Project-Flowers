import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Img } from '../components/Img'
import { Fade, Lines } from '../components/Motion'

const bouquets = [
  { img: 'c1', name: 'Morning Peach', desc: 'Garden roses, ranunculus and wild grasses in a clear vase.', price: 85 },
  { img: 'c2', name: 'Ember', desc: 'Snapdragons, spray roses and parrot tulips in warm orange.', price: 72 },
  { img: 'c4', name: 'Old Rose', desc: 'Peonies and heavy-headed garden roses, loosely tied.', price: 96 },
  { img: 'c3', name: 'Tulip Study', desc: 'French tulips in one colour, left to open in their own time.', price: 48 },
  { img: 'c5', name: 'Petal Cloud', desc: 'Blush and cream roses gathered into a low, full dome.', price: 110 },
  { img: 'c6', name: 'Table for Two', desc: 'A low arrangement for dinner, short enough to talk over.', price: 64 },
]

export function Collection() {
  const [all, setAll] = useState(false)
  const shown = all ? bouquets : bouquets.slice(0, 4)

  return (
    <section className="collection" id="collection" aria-labelledby="collection-title">
      <header className="collection__head">
        <Lines id="collection-title" className="collection__title" lines={['Bouquets for', 'late summer']} />
        <Fade className="collection__note" delay={0.2}>
          <p>Each bouquet is made the morning it leaves the studio. Stems change with the market, the shape and colour stay.</p>
        </Fade>
      </header>

      <ul className="collection__grid">
        <AnimatePresence initial={false}>
          {shown.map((b, i) => (
            <motion.li
              key={b.name}
              className={`piece piece--${i + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.12 }}
            >
              <a href="#visit" className="piece__link" aria-label={`Order ${b.name}, €${b.price}`}>
                <div className="piece__frame">
                  <Img name={b.img} alt={`${b.name}: ${b.desc}`} sizes="(max-width: 768px) 92vw, 40vw" />
                  <span className="piece__order" aria-hidden="true">Order</span>
                </div>
                <div className="piece__meta">
                  <h3 className="piece__name">{b.name}</h3>
                  <p className="piece__price">€{b.price}</p>
                  <p className="piece__desc">{b.desc}</p>
                </div>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="collection__more">
        {all ? (
          <a href="#visit" className="btn btn--solid">
            <span>Order a bouquet</span>
          </a>
        ) : (
          <button className="btn btn--line" onClick={() => setAll(true)}>
            <span>View the full collection</span>
          </button>
        )}
      </div>
    </section>
  )
}
