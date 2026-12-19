import { Img } from '../components/Img'
import { Fade } from '../components/Motion'

const works = [
  { img: 'g1', alt: 'Вёдра со свежими цветами у витрины мастерской' },
  { img: 'g7', alt: 'Свадебный букет из белых роз в крафтовой бумаге' },
  { img: 'g4', alt: 'Персиковые георгины крупным планом' },
  { img: 'g3', alt: 'Тёмная композиция из роз, протеи и анемонов' },
]

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__row">
        <div className="about__image">
          <Img name="about" alt="Бледно-розовая роза в стеклянной бутылке" sizes="(max-width: 900px) 92vw, 40vw" />
        </div>
        <Fade className="about__text">
          <h2 id="about-title" className="h2">
            Небольшая мастерская на Липовой улице
          </h2>
          <p>
            «Шалфей» открылся в 2014 году в бывшем магазине семян. Дважды в неделю мы ездим на фермерский рынок, поэтому в
            букетах только то, что сейчас в сезоне, и ничего лежалого.
          </p>
          <dl className="facts">
            <div>
              <dt>12 лет</dt>
              <dd>собираем букеты</dd>
            </div>
            <div>
              <dt>4 флориста</dt>
              <dd>в мастерской каждый день</dd>
            </div>
            <div>
              <dt>80 км</dt>
              <dd>от поля до вазы</dd>
            </div>
          </dl>
        </Fade>
      </div>

      <ul className="works" aria-label="Наши работы">
        {works.map((w, i) => (
          <Fade key={w.img} delay={0.06 * i} className="works__item" as="li">
            <Img name={w.img} alt={w.alt} sizes="(max-width: 600px) 46vw, 23vw" />
          </Fade>
        ))}
      </ul>
    </section>
  )
}
