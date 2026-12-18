import { useEffect, useRef, useState } from "react"
import { Fancybox } from "@fancyapps/ui/dist/fancybox/"
import { en_EN } from "@fancyapps/ui/dist/fancybox/l10n/en_EN.js"
import "@fancyapps/ui/dist/fancybox/fancybox.css"

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2">
    <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14m-5-5 5 5-5 5"} />
  </svg>
)

const Rune = ({ children }: { children: React.ReactNode }) => (
  <span className="rune" aria-hidden="true">
    {children}
  </span>
)

const services = [
  {
    number: "01",
    title: "Печать вашей модели",
    text: "Загрузите STL — проверим геометрию, подберём опоры и напечатаем в разрешении до 12K.",
    icon: "⌁",
  },
  {
    number: "02",
    title: "Создание героя",
    text: "Соберём уникальную миниатюру по вашему описанию, референсам и листу персонажа.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Отряд для кампании",
    text: "Напечатаем монстров, NPC и героев в едином масштабе — от ваншота до большой саги.",
    icon: "⚔",
  },
  {
    number: "04",
    title: "Покраска мастером",
    text: "От базовой игровой покраски до выставочного уровня с эффектами и оформлением базы.",
    icon: "◈",
  },
]

const modeling = "Разработка 3D-макета миниатюры по картинке или описанию."
const painting = "Покраска миниатюры и художественная покраска подставки."

const packages = [
  {
    title: "Под ключ",
    label: "Полный цикл",
    featured: true,
    steps: [modeling, "3D-печать миниатюры.", painting],
    prices: ["8 000 ₽", "от 9 000 ₽"],
  },
  {
    title: "Печать + покрас",
    label: "Есть 3D-макет",
    featured: false,
    steps: ["Проверка вашего 3D-макета, мелкие правки и ручная корректировка при необходимости.", "3D-печать миниатюры.", painting],
    prices: ["6 000 ₽", "от 7 000 ₽"],
  },
  {
    title: "Макет + печать",
    label: "Без покраски",
    featured: false,
    steps: [modeling, "3D-печать миниатюры."],
    prices: ["5 000 ₽", "от 6 000 ₽"],
  },
]

const individualServices = [
  { title: "Печать миниатюры", text: "Без моделирования и покраски. Цена для стандартного размера 30–40 мм.", price: "от 1 500 ₽" },
  { title: "Художественный покрас", text: "Реалистичная покраска с проработкой мельчайших деталей и декоративным оформлением подставки. Стоимость обсуждается индивидуально и зависит от размера, сложности и ваших пожеланий.", price: "от 6 000 ₽" },
]

const packageContact = (title: string) =>
  `https://t.me/your_fantasies?text=${encodeURIComponent(`Здравствуйте! Хочу обсудить: «${title}».`)}`

function PackagesSection() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="relative scroll-mt-18 overflow-hidden border-y border-[#e9b949]/30 bg-[#11130e]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#41321a_0%,transparent_62%),radial-gradient(ellipse_at_bottom_right,#193331_0%,transparent_63%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
        <header className="relative isolate mb-10 overflow-hidden border-b border-[#e9b949]/30 pb-9 sm:mb-12">
          <svg aria-hidden="true" viewBox="0 0 240 240" className="pointer-events-none absolute -top-8 right-0 -z-10 w-36 text-[#e9b949]/25 sm:w-60" fill="none" stroke="currentColor">
            <circle cx="120" cy="120" r="106" strokeDasharray="2 6" />
            <circle cx="120" cy="120" r="94" />
            <path d="m120 26 82 47v94l-82 47-82-47V73zm0 0 52 137H68zm-82 47h164l-82 141zm0 94 82-47 82 47m-82-141v94" />
          </svg>
          <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[.18em] text-[#f4cc70]"><span aria-hidden="true">✦</span> Миниатюры на заказ</p>
          <h2 id="packages-title" className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-none font-black tracking-tight text-[#f6d583] uppercase">Пакеты</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#ded9cb]">От 3D-макета по вашему описанию до расписанной фигурки — выберите, какие этапы поручить мастерской.</p>
        </header>

        <div className="grid gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.title} className={`flex min-w-0 flex-col rounded-xl border p-5 sm:p-7 ${item.featured ? "border-[#e9b949] bg-linear-to-b from-[#352a16] to-[#17150e] shadow-[0_0_36px_#e9b94926] ring-1 ring-[#e9b949]/30" : "border-[#e9b949]/25 bg-[#101410]"}`}>
              <p className={`mb-4 w-fit rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${item.featured ? "bg-[#e9b949] text-[#20180c]" : "border border-[#e9b949]/30 text-[#f0cb77]"}`}>{item.label}</p>
              <h3 className="font-display text-2xl font-bold text-[#faf1dd]">{item.title}</h3>
              <ol className="mt-6 mb-7 grid gap-3 text-sm leading-6 text-[#ded9cb]">
                {item.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border border-[#e9b949]/40 text-xs font-bold text-[#f0cb77]">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <dl className="mt-auto divide-y divide-[#e9b949]/20 border-y border-[#e9b949]/20">
                {item.prices.map((price, index) => (
                  <div key={price} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
                    <dt className="text-sm text-[#ded9cb]">{index === 0 ? "25–50 мм" : "Более 55 мм"}</dt>
                    <dd className="text-xl font-extrabold whitespace-nowrap text-[#f6d583]">{price}</dd>
                  </div>
                ))}
              </dl>
              <a href={packageContact(item.title)} target="_blank" rel="noreferrer" aria-label={`Обсудить пакет «${item.title}» в Telegram`} className={`mt-5 flex min-h-12 items-center justify-between gap-3 rounded-md border border-[#e9b949] px-4 text-sm font-bold transition-colors ${item.featured ? "bg-[#e9b949] text-[#17140c] hover:bg-[#f6d583]" : "text-[#f6d583] hover:bg-[#e9b949] hover:text-[#17140c]"}`}>
                Обсудить пакет <Arrow diagonal />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-[#85c9bd]/25 bg-[#0d1715] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-[#f2eee4]">Отдельные услуги</h3>
            <a href="#gallery" className="inline-flex min-h-11 items-center gap-3 rounded-md border border-[#85c9bd]/55 px-4 text-sm font-bold text-[#9fe4d5] transition-colors hover:bg-[#9fe4d5] hover:text-[#0d1715]">
              Смотреть галерею <Arrow diagonal />
            </a>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {individualServices.map((service) => (
              <article key={service.title} className="rounded-lg border border-[#85c9bd]/20 bg-[#101c19] p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-base font-bold text-[#f2eee4]">{service.title}</h4>
                  <p className="text-base font-bold whitespace-nowrap text-[#9fe4d5]">{service.price}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#d2ded8]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const products = [
  { name: "Драконорождённый паладин", type: "Герои", size: "32 мм", price: "2 490 ₽", position: "50% 44%" },
  { name: "Страж обсидиановых врат", type: "Монстры", size: "54 мм", price: "3 790 ₽", position: "50% 28%" },
  { name: "Рыцарь северного ордена", type: "Герои", size: "32 мм", price: "2 190 ₽", position: "48% 62%" },
]

const steps = [
  ["01", "Выберите путь", "Готовая модель из каталога или ваш собственный STL-файл."],
  ["02", "Настройте героя", "Масштаб, материал, уровень покраски и оформление базы."],
  ["03", "Подтвердите заказ", "Покажем цифровой превью и согласуем все детали до печати."],
  ["04", "Начните приключение", "Бережно упакуем и отправим фигурку в любую точку России."],
]

const gallery = [
  { title: "Драконорождённый паладин", detail: "Печать без покраски", file: "dragonborn-paladin.png", aspect: "aspect-[4/5]" },
  { title: "Лесной следопыт", detail: "Художественный покрас", file: "gallery/ranger.webp", aspect: "aspect-square" },
  { title: "Пепельный дракон", detail: "Художественный покрас", file: "gallery/dragon.webp", aspect: "aspect-[5/4]" },
  { title: "Хранитель склепа", detail: "Художественный покрас", file: "gallery/necromancer.webp", aspect: "aspect-[5/6]" },
  { title: "Страж подгорья", detail: "Оформление подставки", file: "gallery/dwarf.webp", aspect: "aspect-[5/6]" },
  { title: "Доспех паладина", detail: "Детализация печати", file: "gallery/armor.webp", aspect: "aspect-[5/4]" },
]

function GalleryCard({ item }: { item: (typeof gallery)[number] }) {
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}assets/${item.file}`

  return (
    <li className="mb-4 break-inside-avoid sm:mb-5">
      <a href={src} data-fancybox="miniatures" data-caption={`${item.title} · ${item.detail}`} aria-label={`Увеличить фото: ${item.title}`} className={`group relative block overflow-hidden rounded-xl border border-[#e9b949]/25 bg-[#101815] transition-colors hover:border-[#e9b949] ${item.aspect}`}>
        {failed ? (
          <span className="absolute inset-x-4 top-1/3 text-center text-sm text-[#ded9cb]">Изображение недоступно</span>
        ) : (
          <img src={src} alt={item.title} loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        )}
        <span aria-hidden="true" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-[#e9b949]/55 bg-[#101410] text-[#f6d583] transition-colors group-hover:bg-[#e9b949] group-hover:text-[#17140c]"><Arrow diagonal /></span>
        <span className="absolute inset-x-0 bottom-0 bg-[#080d0b]/95 px-4 py-3">
          <span className="block font-display text-base font-bold text-[#f2eee4]">{item.title}</span>
          <span className="mt-1 block text-sm text-[#9fe4d5]">{item.detail}</span>
        </span>
      </a>
    </li>
  )
}

function GallerySection() {
  const root = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const container = root.current
    if (!container) return
    const selector = '[data-fancybox="miniatures"]'
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    Fancybox.bind(container, selector, {
      zoomEffect: !reducedMotion,
      ...(reducedMotion && { fadeEffect: false, showClass: false, hideClass: false }),
      mainStyle: {
        "--f-arrow-width": "44px",
        "--f-arrow-height": "44px",
        "--f-arrow-color": "#f6d583",
        "--f-button-color": "#f6d583",
        "--f-button-width": "44px",
        "--f-button-height": "44px",
        "--f-button-outline-color": "#e9b949",
      },
      l10n: {
        ...en_EN,
        CLOSE: "Закрыть",
        NEXT: "Следующее фото",
        PREV: "Предыдущее фото",
        MODAL: "Чтобы закрыть галерею, нажмите Esc",
        IMAGE_ERROR: "Не удалось загрузить изображение",
        TOGGLE_THUMBS: "Показать или скрыть миниатюры",
        TOGGLE_ZOOM: "Изменить масштаб",
      },
    })
    return () => Fancybox.unbind(container, selector)
  }, [])

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-18 border-y border-[#e9b949]/20 bg-[#0b100e] bg-[radial-gradient(ellipse_at_top_right,#1b312a_0%,transparent_52%),radial-gradient(ellipse_at_bottom_left,#2d2113_0%,transparent_48%)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
        <header className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-[#e9b949]/25 pb-7">
          <div>
            <p className="mb-3 text-sm font-bold tracking-[.18em] text-[#f4cc70] uppercase"><span aria-hidden="true">✦</span> Витрина мастерской</p>
            <h2 id="gallery-title" className="font-display text-[clamp(2.5rem,6vw,4.6rem)] leading-none font-black tracking-tight text-[#f2eee4] uppercase">Галерея <span className="text-[#f6d583]">миниатюр</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#ded9cb]">Рассмотрите фактуру печати, детали покраски и оформление подставок. Нажмите на фото, чтобы его увеличить.</p>
        </header>
        <ul ref={root} aria-label="Примеры миниатюр" className="gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
          {gallery.map((item) => <GalleryCard key={item.file} item={item} />)}
        </ul>
      </div>
    </section>
  )
}

const faqs = [
  ["Какой формат файла нужен?", "Лучше всего STL или OBJ. Если модель требует подготовки, наш мастер исправит геометрию и расставит поддержки перед печатью."],
  ["Из какого материала вы печатаете?", "Используем ударопрочную фотополимерную смолу с высокой детализацией. Для крупных элементов можем предложить FDM-печать."],
  ["Сколько занимает изготовление?", "Обычно 5–8 рабочих дней без покраски и 10–18 дней с покраской. Срок зависит от размера и сложности модели."],
]

function App() {
  const [filter, setFilter] = useState("Все")
  const [openFaq, setOpenFaq] = useState(0)

  const filteredProducts = filter === "Все" ? products : products.filter((product) => product.type === filter)

  return (
    <main className="min-h-screen overflow-hidden bg-[#070908] text-[#f2eee4]">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070908]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Твои фантазии — на главную">
            <span className="brand-mark">W</span>
            <span className="font-display text-sm font-bold tracking-[0.18em]">ТВОИ ФАНТАЗИИ</span>
          </a>
          <div className="hidden items-center gap-5 text-xs font-semibold tracking-wide text-white/65 md:flex lg:gap-8">
            <a className="nav-link" href="#services">Услуги</a>
            <a className="nav-link inline-flex min-h-11 items-center text-sm font-bold text-[#f6d583]" href="#packages">Пакеты</a>
            <a className="nav-link" href="#catalog">Каталог</a>
            <a className="nav-link" href="#process">Как это работает</a>
            <a className="nav-link" href="#about">О мастерской</a>
          </div>
          <div className="header-contacts">
            <a href="https://t.me/your_fantasies" target="_blank" rel="noreferrer" aria-label="Написать в Telegram" title="Telegram">
              <img src={`${import.meta.env.BASE_URL}assets/telegram.svg`} alt="" />
            </a>
            <a href="https://max.ru/your_fantasies" target="_blank" rel="noreferrer" aria-label="Написать в MAX" title="MAX">
              <img src={`${import.meta.env.BASE_URL}assets/max.svg`} alt="" />
            </a>
            <a className="phone-link" href="tel:+79111111111">+7 911 111 11 11</a>
          </div>
        </div>
      </nav>

      <section className="hero-grid relative min-h-[860px] pt-18 lg:min-h-screen">
        <div className="hero-glow" />
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-8 px-5 py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div className="relative z-10 max-w-3xl">
            <div className="eyebrow mb-7">
              <span className="pulse-dot" />
              Мастерская работает · заказы открыты
            </div>
            <h1 className="font-display text-[clamp(3.5rem,7.4vw,7.5rem)] font-black uppercase leading-[.86] tracking-[-.055em]">
              Ваш герой
              <span className="title-outline block">обретает форму</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-white/58 sm:text-lg">
              Создаём коллекционные миниатюры для D&D: детальная 3D-печать, персональный дизайн и ручная покраска.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#catalog" className="button-primary">
                Выбрать миниатюру <Arrow />
              </a>
              <a href="#packages" className="button-ghost">
                Смотреть пакеты <Arrow diagonal />
              </a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[.17em] text-white/40">
              <span>12K разрешение</span>
              <span>Смола Premium</span>
              <span>Доставка по РФ</span>
            </div>
          </div>

          <div className="hero-art relative mx-auto h-[560px] w-full max-w-[520px] self-end lg:h-[720px]">
            <div className="arc arc-one" />
            <div className="arc arc-two" />
            <span className="floating-rune left-2 top-32">ᚱ</span>
            <span className="floating-rune right-3 top-48">ᛉ</span>
            <img
              src={`${import.meta.env.BASE_URL}assets/dragonborn-paladin.png`}
              alt="Миниатюра драконорождённого паладина"
              className="absolute inset-0 h-full w-full object-cover object-center [mask-image:linear-gradient(to_bottom,black_78%,transparent_98%)]"
            />
            <div className="spec-card">
              <span>Масштаб</span>
              <strong>32 мм</strong>
              <i />
              <span>Детализация</span>
              <strong>12K</strong>
            </div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div>ГЕРОИ <b>✦</b> МОНСТРЫ <b>✦</b> АРТЕФАКТЫ <b>✦</b> ЦЕЛЫЕ МИРЫ <b>✦</b> ГЕРОИ <b>✦</b> МОНСТРЫ</div>
        </div>
      </section>

      <section id="services" className="section-shell">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Наши возможности</p>
            <h2>От идеи до <span>игрового стола</span></h2>
          </div>
          <p>Берём на себя весь путь создания миниатюры — от цифрового эскиза до последнего блика на доспехе.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service.number} className="service-card group">
              <div className="flex items-start justify-between">
                <Rune>{service.icon}</Rune>
                <span className="text-xs text-white/25">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <button className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#e9b949] opacity-70 transition group-hover:opacity-100">
                Подробнее <Arrow />
              </button>
            </article>
          ))}
        </div>
      </section>

      <PackagesSection />

      <section id="catalog" className="section-shell border-y border-white/8 bg-[#0b0e0c]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="section-kicker">Готовы к приключению</p>
            <h2 className="section-title">Популярные <span>герои</span></h2>
          </div>
          <div className="filter-tabs" role="tablist" aria-label="Фильтр каталога">
            {["Все", "Герои", "Монстры"].map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""} role="tab" aria-selected={filter === item}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <span className="product-tag">{product.type}</span>
                <span className="product-index">0{index + 1}</span>
                <img src={`${import.meta.env.BASE_URL}assets/dragonborn-paladin.png`} alt={product.name} style={{ objectPosition: product.position }} />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[.18em] text-white/35">{product.size} · Resin 12K</p>
                    <h3 className="font-display text-xl font-bold">{product.name}</h3>
                  </div>
                  <strong className="whitespace-nowrap text-[#e9b949]">{product.price}</strong>
                </div>
                <a href="https://t.me/your_fantasies" target="_blank" rel="noreferrer" className="add-button">
                  Заказать фигурку <Arrow diagonal />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section-shell relative">
        <div className="process-glow" />
        <div className="section-heading">
          <div>
            <p className="section-kicker">Путь создания</p>
            <h2>Четыре шага <span>до легенды</span></h2>
          </div>
          <p>Прозрачный процесс без бросков на удачу. Вы контролируете образ героя на каждом этапе.</p>
        </div>
        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="step-line" />
          {steps.map(([number, title, text]) => (
            <div key={number} className="step">
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <GallerySection />

      <section id="about" className="section-shell">
        <div className="quote-panel">
          <div className="quote-image">
            <img src={`${import.meta.env.BASE_URL}assets/dragonborn-paladin.png`} alt="" />
          </div>
          <div className="relative z-10 p-8 sm:p-12 lg:p-16">
            <div className="mb-8 flex gap-1 text-[#e9b949]" aria-label="5 из 5 звёзд">★★★★★</div>
            <blockquote className="font-display text-2xl font-semibold leading-snug sm:text-4xl">
              «Мастерская поймала характер моего паладина с первого эскиза. На столе он выглядит так, будто только что вышел из нашей кампании».
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="avatar">АК</div>
              <div>
                <strong className="block text-sm">Алексей Ковалёв</strong>
                <span className="text-xs text-white/40">Мастер игры, кампания «Пепел Севера»</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="section-kicker">Свиток знаний</p>
            <h2 className="section-title">Частые <span>вопросы</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/45">Не нашли ответ? Напишите мастеру — поможем оценить даже самую необычную задумку.</p>
          </div>
          <div className="border-t border-white/10">
            {faqs.map(([question, answer], index) => (
              <div key={question} className="faq-item">
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{question}</span>
                  <span className={openFaq === index ? "rotate-45" : ""}>+</span>
                </button>
                {openFaq === index && <p>{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-6 lg:px-8">
        <div className="cta-panel mx-auto max-w-7xl">
          <div>
            <p className="section-kicker !text-[#171910]/55">Ваша очередь бросать кубик</p>
            <h2>Создадим героя,<br />которого запомнят</h2>
          </div>
          <a className="cta-button" href="#packages">Начать создание <Arrow diagonal /></a>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row">
          <div>
            <a href="#" className="flex items-center gap-3"><span className="brand-mark">W</span><span className="font-display text-sm font-bold tracking-[.18em]">ТВОИ ФАНТАЗИИ</span></a>
            <p className="mt-4 max-w-xs text-xs leading-5 text-white/35">Миниатюры для настольных ролевых игр, созданные с вниманием к каждой детали.</p>
          </div>
          <div className="grid grid-cols-2 gap-12 text-xs sm:grid-cols-3">
            <div><strong>Мастерская</strong><a href="#services">Услуги</a><a href="#process">Процесс</a></div>
            <div><strong>Помощь</strong><a href="#catalog">Каталог</a><a href="#about">Отзывы</a></div>
            <div><strong>Связаться</strong><a href="tel:+79111111111">+7 911 111 11 11</a><a href="https://t.me/your_fantasies" target="_blank" rel="noreferrer">Telegram</a><a href="https://max.ru/your_fantasies" target="_blank" rel="noreferrer">MAX</a></div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-[10px] uppercase tracking-[.12em] text-white/25">
          <span>© 2025 Твои фантазии</span>
          <span>Создано для великих приключений</span>
        </div>
      </footer>
    </main>
  )
}

export default App
