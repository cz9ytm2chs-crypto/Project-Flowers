import { Img } from '../components/Img'
import { Fade, Lines, Unveil } from '../components/Motion'

const facts = [
  { k: 'Since 2014', v: 'in a former seed shop on Linden Lane' },
  { k: 'Within 80 km', v: 'where every stem we use is grown' },
  { k: 'No floral foam', v: 'only water, moss, twine and paper' },
]

export function About() {
  return (
    <section className="about" id="studio" aria-labelledby="about-title">
      <Unveil className="about__image" parallax={60}>
        <Img name="about" alt="A single pale rose in a glass bottle, lit by late-afternoon sun" sizes="(max-width: 768px) 100vw, 48vw" />
      </Unveil>

      <div className="about__text">
        <Lines
          id="about-title"
          className="about__title"
          lines={['We follow', 'the season,', 'not the trend.']}
        />
        <Fade className="about__body" delay={0.2}>
          <p className="dropcap">
            Élise Moreau opened Maison Sauge in the old seed shop her grandmother ran. The shelves of paper packets became
            a cold room, the counter became a workbench, and the garden behind it was replanted with roses, sweet peas and
            herbs that never survive a delivery truck.
          </p>
          <p>
            We buy at the growers' market twice a week and cut from the garden every morning. What is good that week
            decides the bouquet; we would rather send you three perfect stems than twenty tired ones.
          </p>
        </Fade>
        <dl className="facts">
          {facts.map((f, i) => (
            <Fade key={f.k} delay={0.1 * i} className="facts__item">
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </Fade>
          ))}
        </dl>
      </div>
    </section>
  )
}
