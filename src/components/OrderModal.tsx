import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { Img } from './Img'
import { bouquets, CUSTOM_ID, DELIVERY_PRICE, FREE_DELIVERY_FROM, rub } from '../data'

const SLOTS = ['9:00–11:00', '11:00–13:00', '13:00–15:00', '15:00–17:00', '17:00–19:00', '19:00–22:00']

function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

type Props = { open: boolean; initial?: string; onClose: () => void }

export function OrderModal({ open, initial, onClose }: Props) {
  const [item, setItem] = useState(initial ?? bouquets[0].id)
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [date, setDate] = useState(isoDate(new Date()))
  const [slot, setSlot] = useState(SLOTS[2])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [card, setCard] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    setItem(initial ?? bouquets[0].id)
    setDone(null)
    setError('')
    const prev = document.activeElement as HTMLElement | null
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('button, input')?.focus())
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [open, initial, onClose])

  const bouquet = bouquets.find((b) => b.id === item)
  const base = bouquet?.price ?? 3500
  const delivery = method === 'pickup' || base >= FREE_DELIVERY_FROM ? 0 : DELIVERY_PRICE
  const total = base + delivery

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const problem =
      name.trim().length < 2
        ? 'Укажите ваше имя'
        : !/^[+()\d\s-]{7,}$/.test(phone)
          ? 'Укажите телефон, чтобы мы подтвердили заказ'
          : method === 'delivery' && address.trim().length < 5
            ? 'Укажите адрес доставки'
            : ''
    if (problem) {
      setError(problem)
      return
    }
    setError('')
    setDone(String(Math.floor(1000 + Math.random() * 9000)))
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="modal__backdrop" onClick={onClose} />
          <motion.div
            ref={dialogRef}
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-title"
            data-lenis-prevent
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="modal__close" onClick={onClose} aria-label="Закрыть">
              <X size={22} />
            </button>

            {done ? (
              <div className="done" role="status">
                <span className="done__icon">
                  <Check size={28} aria-hidden="true" />
                </span>
                <h2 id="order-title" className="h2">
                  Заказ №{done} принят
                </h2>
                <p>
                  {bouquet ? `Букет «${bouquet.name}»` : 'Индивидуальный букет'}, {method === 'pickup' ? 'самовывоз' : 'доставка'}{' '}
                  {new Date(`${date}T12:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}, {slot}.
                </p>
                <p>Флорист перезвонит на {phone} в течение 10 минут, чтобы подтвердить заказ и оплату.</p>
                <button className="btn btn--solid" onClick={onClose}>
                  Вернуться на сайт
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 id="order-title" className="h2">
                  Оформление заказа
                </h2>

                <fieldset className="ofield">
                  <legend>Букет</legend>
                  <div className="picks">
                    {[...bouquets, { id: CUSTOM_ID, img: 'sig', name: 'Свой букет', price: 3500 }].map((b) => (
                      <label key={b.id} className={`pick ${item === b.id ? 'pick--on' : ''}`}>
                        <input type="radio" name="bouquet" value={b.id} checked={item === b.id} onChange={() => setItem(b.id)} />
                        <span className="pick__img">
                          <Img name={b.img} alt="" sizes="56px" />
                        </span>
                        <span className="pick__name">{b.name}</span>
                        <span className="pick__price">{b.id === CUSTOM_ID ? `от ${rub(b.price)}` : rub(b.price)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="ofield">
                  <legend>Получение</legend>
                  <div className="seg" role="radiogroup">
                    <label className={method === 'delivery' ? 'seg--on' : ''}>
                      <input type="radio" name="method" checked={method === 'delivery'} onChange={() => setMethod('delivery')} />
                      Доставка
                    </label>
                    <label className={method === 'pickup' ? 'seg--on' : ''}>
                      <input type="radio" name="method" checked={method === 'pickup'} onChange={() => setMethod('pickup')} />
                      Самовывоз
                    </label>
                  </div>
                  <div className="row2">
                    <label className="input">
                      <span>Дата</span>
                      <input type="date" value={date} min={isoDate(new Date())} onChange={(e) => setDate(e.target.value)} />
                    </label>
                    <label className="input">
                      <span>Время</span>
                      <select value={slot} onChange={(e) => setSlot(e.target.value)}>
                        {SLOTS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {method === 'delivery' && (
                    <label className="input">
                      <span>Адрес доставки</span>
                      <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Улица, дом, квартира" />
                    </label>
                  )}
                </fieldset>

                <fieldset className="ofield">
                  <legend>Контакты</legend>
                  <div className="row2">
                    <label className="input">
                      <span>Ваше имя</span>
                      <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                    </label>
                    <label className="input">
                      <span>Телефон</span>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 900 000-00-00" />
                    </label>
                  </div>
                  <label className="input">
                    <span>Текст открытки (необязательно)</span>
                    <input value={card} onChange={(e) => setCard(e.target.value)} placeholder="С днём рождения!" />
                  </label>
                </fieldset>

                <div className="total">
                  <div className="total__rows">
                    <span>Букет</span>
                    <span>{item === CUSTOM_ID ? `от ${rub(base)}` : rub(base)}</span>
                    <span>Доставка</span>
                    <span>{delivery ? rub(delivery) : 'бесплатно'}</span>
                  </div>
                  <div className="total__sum">
                    <span>Итого</span>
                    <strong>{rub(total)}</strong>
                  </div>
                  <p className="total__error" aria-live="polite">
                    {error}
                  </p>
                  <button type="submit" className="btn btn--solid btn--wide">
                    Оформить заказ
                  </button>
                  <p className="total__fine">Оплата после звонка флориста: картой, по СБП или курьеру.</p>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
