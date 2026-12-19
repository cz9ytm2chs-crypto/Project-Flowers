import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { scroller } from './lenis'
import { OrderContext } from './order'
import { Nav } from './components/Nav'
import { OrderModal } from './components/OrderModal'
import { Hero } from './sections/Hero'
import { Catalog } from './sections/Catalog'
import { Custom } from './sections/Custom'
import { Delivery } from './sections/Delivery'
import { About } from './sections/About'
import { Contacts } from './sections/Contacts'

export default function App() {
  const [order, setOrder] = useState<{ open: boolean; id?: string }>({ open: false })

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -70 }, lerp: 0.1 })
    scroller.current = lenis
    return () => {
      lenis.destroy()
      scroller.current = null
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('modal-open', order.open)
    if (order.open) scroller.current?.stop()
    else scroller.current?.start()
  }, [order.open])

  const openOrder = useCallback((id?: string) => setOrder({ open: true, id }), [])
  const close = useCallback(() => setOrder((o) => ({ ...o, open: false })), [])

  return (
    <MotionConfig reducedMotion="user">
      <OrderContext.Provider value={openOrder}>
        <a href="#main" className="skip">
          Перейти к содержимому
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Catalog />
          <Custom />
          <Delivery />
          <About />
        </main>
        <Contacts />
        <div className="mobile-bar">
          <a href="tel:+79000142290" className="btn btn--line">
            Позвонить
          </a>
          <button className="btn btn--solid" onClick={() => openOrder()}>
            Заказать букет
          </button>
        </div>
        <OrderModal open={order.open} initial={order.id} onClose={close} />
      </OrderContext.Provider>
    </MotionConfig>
  )
}
