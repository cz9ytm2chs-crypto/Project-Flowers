import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Phone } from 'lucide-react'
import { scroller } from '../lenis'
import { useOrder } from '../order'

const links = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#custom', label: 'Свой букет' },
  { href: '#delivery', label: 'Доставка' },
  { href: '#contacts', label: 'Контакты' },
]

export function Nav() {
  const order = useOrder()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 30))

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (open) scroller.current?.stop()
    else scroller.current?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <a href="#top" className="nav__brand" aria-label="Шалфей, наверх">
          Шалфей
          <small>цветочная мастерская</small>
        </a>
        <nav aria-label="Основное меню">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav__link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__right">
          <a href="tel:+79000142290" className="nav__phone">
            <Phone size={16} aria-hidden="true" />
            +7 900 014-22-90
          </a>
          <button className="btn btn--solid btn--sm" onClick={() => order()}>
            Заказать букет
          </button>
        </div>
        <button className="nav__burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Закрыть меню' : 'Открыть меню'}</span>
          <span className={`burger ${open ? 'burger--open' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul>
              {links.map((l) => (
                <li key={l.href} className="menu__item">
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu__actions">
              <button
                className="btn btn--solid"
                onClick={() => {
                  setOpen(false)
                  order()
                }}
              >
                Заказать букет
              </button>
              <a href="tel:+79000142290" className="btn btn--line">
                Позвонить
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
