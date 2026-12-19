export type Bouquet = {
  id: string
  img: string
  name: string
  desc: string
  price: number
  tags: string[]
  badge?: string
}

export const bouquets: Bouquet[] = [
  { id: 'peach', img: 'c1', name: 'Персиковое утро', desc: 'Садовые розы, ранункулюсы и полевые травы', price: 5900, tags: ['roses'], badge: 'Хит' },
  { id: 'ember', img: 'c2', name: 'Огонёк', desc: 'Львиный зев, кустовые розы и тюльпаны', price: 4200, tags: ['mix'] },
  { id: 'tulips', img: 'c3', name: 'Тюльпаны', desc: '25 французских тюльпанов в крафте', price: 2900, tags: ['tulips'], badge: 'Сезон' },
  { id: 'peony', img: 'c4', name: 'Пионы', desc: 'Пышные пионы и пионовидные розы', price: 7900, tags: ['peonies'] },
  { id: 'cloud', img: 'c5', name: 'Облако', desc: 'Кремовые и розовые розы, большой букет', price: 8500, tags: ['roses'] },
  { id: 'dinner', img: 'c6', name: 'Ужин на двоих', desc: 'Низкая композиция на стол в вазе', price: 3900, tags: ['mix'], badge: 'Новинка' },
]

export const CUSTOM_ID = 'custom'
export const DELIVERY_PRICE = 350
export const FREE_DELIVERY_FROM = 5000

export const rub = (n: number) => `${n.toLocaleString('ru-RU')} ₽`
