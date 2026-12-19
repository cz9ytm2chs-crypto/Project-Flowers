import { ArrowUpRight } from 'lucide-react'
import { Fade } from '../components/Motion'
import { useOrder } from '../order'

export function Contacts() {
  const order = useOrder()
  return (
    <footer className="contacts" id="contacts" aria-labelledby="contacts-title">
      <Fade className="contacts__cta">
        <h2 id="contacts-title" className="h2">
          Закажите букет сейчас, и через 2 часа он будет у получателя
        </h2>
        <div className="contacts__btns">
          <button className="btn btn--solid" onClick={() => order()}>
            Заказать букет
          </button>
          <a className="btn btn--line" href="tel:+79000142290">
            +7 900 014-22-90
          </a>
        </div>
      </Fade>

      <div className="contacts__grid">
        <div>
          <h3>Адрес</h3>
          <address>Липовая улица, 27, Старый город</address>
        </div>
        <div>
          <h3>Часы работы</h3>
          <p>Ежедневно 9:00–21:00</p>
          <p>Доставка 9:00–22:00</p>
        </div>
        <div>
          <h3>Связаться</h3>
          <a className="ulink" href="mailto:hello@shalfey.example">hello@shalfey.example</a>
          <a className="ulink" href="https://t.me/" target="_blank" rel="noreferrer">
            Telegram <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="ulink" href="https://vk.com/" target="_blank" rel="noreferrer">
            ВКонтакте <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="contacts__base">
        <p>© 2026 Цветочная мастерская «Шалфей». Фотографии с Unsplash.</p>
        <a href="#top" className="ulink">
          Наверх
        </a>
      </div>
    </footer>
  )
}
