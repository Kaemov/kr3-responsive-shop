const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
function toggleMenu(show) {
  nav.classList.toggle('open', show)
  menu.setAttribute('aria-expanded', String(show))
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')))
nav.addEventListener('click', () => toggleMenu(false))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) toggleMenu(false)
})
const hero = document.querySelector('.hero')
if (hero) {
  const slides = [
    {
      id: 1,
      title: 'Studio X1',
      category: 'Наушники',
      price: 12490,
      type: 'Беспроводные наушники',
      specs: ['42 ч работы', 'Bluetooth 5.3', '248 г'],
      description:
        'Активное шумоподавление приглушает гул в транспорте. За 10 минут зарядки вы получите ещё 4 часа музыки.',
      image: 'studio-480.webp',
      isAvailable: true,
    },
    {
      id: 2,
      title: 'Frame 35',
      category: 'Камеры',
      price: 46990,
      type: 'Беззеркальная камера',
      specs: ['24 Мп', 'Объектив 35 мм', '415 г'],
      description:
        'Снимает до 8 кадров в секунду и записывает видео в 4K. В комплекте объектив 35 мм и карта памяти на 64 ГБ.',
      image: '2.webp',
      isAvailable: true,
    },
    {
      id: 3,
      title: 'Pulse S2',
      category: 'Акустика',
      price: 8490,
      type: 'Портативная колонка',
      specs: ['24 Вт', '18 ч работы', '580 г'],
      description:
        'Корпус защищён от брызг. Две колонки можно объединить в стереопару через Bluetooth.',
      image: '3.webp',
      isAvailable: true,
    },
    {
      id: 4,
      title: 'Orbit R1',
      category: 'Часы',
      price: 10990,
      type: 'Умные часы',
      specs: ['До 12 дней', 'Экран 1,4″', '46 г'],
      description:
        'Часы записывают маршрут пробежки без телефона. В памяти помещается до 30 тренировок.',
      image: '4.webp',
      isAvailable: true,
    },
  ]
  let index = 0
  function slide(delta) {
    index = (index + delta + slides.length) % slides.length
    const p = slides[index]
    hero.querySelector('h1').textContent = p.title
    hero.querySelector('.lead').textContent = p.type
    hero.querySelectorAll('.specs span').forEach((el, i) => (el.textContent = p.specs[i]))
    hero.querySelector('.price').textContent = p.price.toLocaleString('ru-RU') + ' ₽'
    hero.querySelector('.now').textContent = '0' + p.id
    hero.querySelector('.stamp').textContent = 'NRD — 00' + p.id
    hero.querySelectorAll('.track i').forEach((el, i) => el.classList.toggle('active', i === index))
    const img = hero.querySelector('img')
    img.srcset =
      index === 0
        ? 'images/studio-480.webp 480w, images/studio-960.webp 960w, images/studio-1200.webp 1200w'
        : ''
    img.src = 'images/' + p.image
    img.alt = p.type + ' ' + p.title
    hero.querySelector('.button').href = index ? 'product-' + p.id + '.html' : 'product.html'
  }
  hero
    .querySelectorAll('button')
    .forEach((btn, i) => btn.addEventListener('click', () => slide(i ? 1 : -1)))
}
const params = new URLSearchParams(location.search)
const topic = document.querySelector('#topic')
if (topic && params.has('id')) topic.value = params.get('id')
if (location.hash === '#query') document.querySelector('#query')?.focus()
// STATIC
const query = document.querySelector('#query')
if (query) {
  const category = document.querySelector('#category')
  const items = document.querySelectorAll('.product-card')
  function filter() {
    let count = 0
    for (const item of items) {
      item.hidden = Boolean(
        (category.value && item.dataset.category !== category.value) ||
        !item.dataset.title.toLowerCase().includes(query.value.toLowerCase().trim()),
      )
      if (!item.hidden) count++
    }
    document.querySelector('.counter').textContent = 'Найдено ' + count
    document.querySelector('#nothing').hidden = count > 0
  }
  query.addEventListener('input', filter)
  category.addEventListener('change', filter)
  document.querySelector('#clear').addEventListener('click', () => {
    query.value = ''
    category.value = ''
    filter()
    query.focus()
  })
}
const form = document.getElementById('order-form')
const message = document.getElementById('form-message')
if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (form.checkValidity()) {
      message.hidden = false
      message.textContent =
        (document.querySelector('#review') ? 'Заявка подготовлена.' : 'Обращение подготовлено.') +
        ' Данные остались на устройстве.'
      form.reset()
    }
  })
  form.addEventListener('input', () => (message.hidden = true))
}
