import { Img } from '../components/Img'
import { Fade } from '../components/Motion'
import { CUSTOM_ID, rub } from '../data'
import { useOrder } from '../order'

const steps = [
  { t: 'Расскажите о поводе', d: 'Кому букет, какие цвета любит человек, какой бюджет.' },
  { t: 'Флорист предложит вариант', d: 'Пришлём фото цветов, которые есть сегодня. Можно что-то поменять.' },
  { t: 'Соберём и привезём', d: 'В тот же день или к нужной дате и времени.' },
]

export function Custom() {
  const order = useOrder()
  return (
    <section className="custom" id="custom" aria-labelledby="custom-title">
      <div className="custom__inner">
        <div className="custom__text">
          <Fade>
            <h2 id="custom-title" className="h2 h2--light">
              Не нашли подходящий? Соберём букет под ваш повод
            </h2>
            <p className="custom__price">От {rub(3500)}, обычно готов за 2–3 часа</p>
          </Fade>
          <ol className="steps">
            {steps.map((s, i) => (
              <Fade key={s.t} delay={0.08 * i} className="steps__item" as="li">
                <span className="steps__n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Fade>
            ))}
          </ol>
          <Fade delay={0.2}>
            <button className="btn btn--ivory" onClick={() => order(CUSTOM_ID)}>
              Оставить заявку
            </button>
          </Fade>
        </div>
        <div className="custom__image">
          <Img name="sig" alt="Букет в крафтовой бумаге с подсолнухом и сухоцветами в руке" sizes="(max-width: 900px) 92vw, 40vw" />
        </div>
      </div>
    </section>
  )
}
