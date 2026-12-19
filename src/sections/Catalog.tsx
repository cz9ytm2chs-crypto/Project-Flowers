import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Img } from '../components/Img'
import { Fade } from '../components/Motion'
import { bouquets, rub } from '../data'
import { useOrder } from '../order'

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'roses', label: 'Розы' },
  { id: 'peonies', label: 'Пионы' },
  { id: 'tulips', label: 'Тюльпаны' },
  { id: 'cheap', label: 'До 4 000 ₽' },
]

export function Catalog() {
  const order = useOrder()
  const [filter, setFilter] = useState('all')
  const shown = bouquets.filter((b) =>
    filter === 'all' ? true : filter === 'cheap' ? b.price <= 4000 : b.tags.includes(filter),
  )

  return (
    <section className="catalog" id="catalog" aria-labelledby="catalog-title">
      <div className="section-head">
        <Fade>
          <h2 id="catalog-title" className="h2">
            Букеты на сегодня
          </h2>
          <p className="section-sub">Все букеты есть в наличии. Цена указана с упаковкой и открыткой.</p>
        </Fade>
        <div className="chips" role="group" aria-label="Фильтр каталога">
          {filters.map((f) => (
            <button key={f.id} className={`chip ${filter === f.id ? 'chip--on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <motion.ul className="grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((b) => (
            <motion.li
              key={b.id}
              className="card"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="card__img" onClick={() => order(b.id)} aria-label={`Заказать букет «${b.name}» за ${rub(b.price)}`}>
                <Img name={b.img} alt={`Букет «${b.name}»: ${b.desc.toLowerCase()}`} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 30vw" />
                {b.badge && <span className="card__badge">{b.badge}</span>}
              </button>
              <div className="card__body">
                <h3 className="card__name">{b.name}</h3>
                <p className="card__desc">{b.desc}</p>
                <div className="card__foot">
                  <span className="card__price">{rub(b.price)}</span>
                  <button className="btn btn--solid btn--sm" onClick={() => order(b.id)}>
                    Заказать
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
