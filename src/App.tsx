import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { Nav } from './components/Nav'
import { scroller } from './lenis'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Collection } from './sections/Collection'
import { Signature } from './sections/Signature'
import { Gallery } from './sections/Gallery'
import { Contact } from './sections/Contact'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -20 }, lerp: 0.09 })
    scroller.current = lenis
    return () => {
      lenis.destroy()
      scroller.current = null
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Collection />
        <Signature />
        <Gallery />
      </main>
      <Contact />
    </MotionConfig>
  )
}
