import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Clock, CreditCard, RefreshCw, Truck } from 'lucide-react'
import { Fade } from '../components/Motion'

const terms = [
  { icon: Truck, t: 'Доставка', d: '350 ₽ по городу, бесплатно при заказе от 5 000 ₽. Самовывоз из мастерской.' },
  { icon: Clock, t: 'Время', d: 'Привезём за 2 часа или в выбранный часовой интервал с 9:00 до 22:00.' },
  { icon: CreditCard, t: 'Оплата', d: 'Картой или по СБП на сайте, наличными или картой курьеру.' },
  { icon: RefreshCw, t: 'Гарантия', d: 'Если букет не понравится, заменим его бесплатно в тот же день.' },
]

const faq = [
  { q: 'Можно заказать анонимно?', a: 'Да. Курьер не назовёт отправителя, а в открытке будет только ваш текст.' },
  { q: 'Что если получателя нет дома?', a: 'Курьер позвонит получателю и вам. Если никто не ответит, привезём повторно в удобное время без доплаты.' },
  { q: 'Сколько простоит букет?', a: 'Розы и пионы стоят 7–10 дней, тюльпаны 5–7. С каждым букетом кладём подкормку и памятку по уходу.' },
  { q: 'Можно ли изменить заказ?', a: 'Да, позвоните или напишите нам до того, как флорист начнёт собирать букет.' },
]

export function Delivery() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="delivery" id="delivery" aria-labelledby="delivery-title">
      <Fade>
        <h2 id="delivery-title" className="h2">
          Доставка и оплата
        </h2>
      </Fade>
      <ul className="terms">
        {terms.map(({ icon: Icon, t, d }, i) => (
          <Fade key={t} delay={0.06 * i} className="term" as="li">
            <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
            <h3>{t}</h3>
            <p>{d}</p>
          </Fade>
        ))}
      </ul>

      <div className="faq">
        <h3 className="faq__title">Частые вопросы</h3>
        {faq.map((f, i) => {
          const isOpen = open === i
          return (
            <div className="faq__item" key={f.q}>
              <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                {f.q}
                <ChevronDown size={20} aria-hidden="true" className="faq__icon" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
