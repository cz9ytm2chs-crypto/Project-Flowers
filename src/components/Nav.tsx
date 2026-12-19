import { useEffect, useState } from 'react'
import { scroller } from '../lenis'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'

const links = [
  { href: '#collection', label: 'Collection' },
  { href: '#studio', label: 'Studio' },
  { href: '#bespoke', label: 'Bespoke' },
  { href: '#visit', label: 'Visit' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240 && !open)
    setScrolled(y > 40)
  })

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
      <motion.header
        className={`nav ${scrolled ? 'nav--solid' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="nav__brand" aria-label="Maison Sauge, back to top">
          Maison Sauge
        </a>
        <nav aria-label="Main">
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
        <a href="#visit" className="nav__order">
          Order a bouquet
        </a>
        <button
          className="nav__burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={`burger ${open ? 'burger--open' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.ul
              initial="hide"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
            >
              {[...links, { href: '#visit', label: 'Order a bouquet' }].map((l) => (
                <li key={l.label} className="menu__item">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    variants={{ hide: { y: '110%' }, show: { y: '0%' } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </motion.ul>
            <p className="menu__foot">27 Linden Lane, Old Town · Tue–Sun, 9–19</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
