import { motion, useReducedMotion } from 'motion/react'
import { Camera, Leaf, Truck } from 'lucide-react'
import { Img } from '../components/Img'
import { bouquets, rub } from '../data'
import { useOrder } from '../order'

const perks = [
  { icon: Truck, text: 'Доставка за 2 часа, бесплатно от 5 000 ₽' },
  { icon: Camera, text: 'Пришлём фото букета перед отправкой' },
  { icon: Leaf, text: 'Цветы от местных фермеров, стоят от 7 дней' },
]

export function Hero() {
  const order = useOrder()
  const reduce = useReducedMotion()
  const featured = bouquets[0]
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: d },
  })

  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <motion.p className="hero__note" {...rise(0.05)}>
          Закажите до 18:00, и привезём сегодня
        </motion.p>
        <motion.h1 className="hero__title" {...rise(0.15)}>
          Свежие букеты с доставкой по городу за 2 часа
        </motion.h1>
        <motion.p className="hero__lede" {...rise(0.25)}>
          Собираем каждое утро из сезонных цветов. Букеты от {rub(2900)}, открытка в подарок.
        </motion.p>
        <motion.div className="hero__ctas" {...rise(0.35)}>
          <a href="#catalog" className="btn btn--solid">
            Выбрать букет
          </a>
          <a href="#custom" className="btn btn--line">
            Собрать свой
          </a>
        </motion.div>
        <motion.ul className="perks" {...rise(0.45)}>
          {perks.map(({ icon: Icon, text }) => (
            <li key={text}>
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        className="hero__media"
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero__img">
          <Img name="hero" eager alt="Букет из садовых роз, астранции и эвкалипта" sizes="(max-width: 900px) 92vw, 45vw" />
        </div>
        <motion.div className="hero__card" {...rise(0.7)}>
          <div className="hero__card-thumb">
            <Img name={featured.img} alt="" sizes="64px" />
          </div>
          <div>
            <p className="hero__card-name">{featured.name}</p>
            <p className="hero__card-price">{rub(featured.price)}</p>
          </div>
          <button className="btn btn--solid btn--sm" onClick={() => order(featured.id)}>
            Заказать
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
