import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CarFront,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Paintbrush,
  Phone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

const heroImage = 'https://images.pexels.com/photos/3849554/pexels-photo-3849554.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const workshopImage = 'https://images.pexels.com/photos/4480507/pexels-photo-4480507.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const paintImage = 'https://images.pexels.com/photos/40649187/pexels-photo-40649187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const polishImage = 'https://images.pexels.com/photos/14615261/pexels-photo-14615261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const detailImage = 'https://images.pexels.com/photos/6873008/pexels-photo-6873008.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const whatsappUrl = 'https://wa.me/79033062027?text=Здравствуйте!%20Хочу%20записаться%20в%20автосервис%20Автодруг.';
const mapUrl = 'https://yandex.ru/maps/org/avtodrug/3789584302';

interface Service {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

const services: Service[] = [
  {
    number: '01',
    title: 'Кузовной ремонт',
    description: 'Восстановим геометрию и внешний вид автомобиля после любых повреждений.',
    icon: Wrench,
    image: workshopImage,
  },
  {
    number: '02',
    title: 'Покраска деталей',
    description: 'Подберём оттенок в цвет кузова и аккуратно нанесём стойкое покрытие.',
    icon: Paintbrush,
    image: paintImage,
  },
  {
    number: '03',
    title: 'Полировка кузова',
    description: 'Вернём лакокрасочному покрытию глубокий блеск и ухоженный вид.',
    icon: Sparkles,
    image: polishImage,
  },
  {
    number: '04',
    title: 'Удаление царапин',
    description: 'Уберём мелкие потёртости и следы эксплуатации без лишней покраски.',
    icon: ShieldCheck,
    image: detailImage,
  },
];

const prices = [
  { title: 'Удаление царапин', note: 'локальный ремонт', price: 'После осмотра' },
  { title: 'Полировка кузова', note: 'весь кузов', price: 'После осмотра' },
  { title: 'Покраска детали', note: 'подбор цвета', price: 'После осмотра' },
  { title: 'Ремонт бампера', note: 'пластик / композит', price: 'После осмотра' },
  { title: 'Ремонт вмятины', note: 'без покраски', price: 'После осмотра' },
];

const gallery = [
  { image: workshopImage, label: 'Работа с кузовом', className: 'gallery-large' },
  { image: paintImage, label: 'Покраска детали', className: '' },
  { image: polishImage, label: 'Полировка кузова', className: '' },
  { image: detailImage, label: 'Детейлинг', className: 'gallery-wide' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Автодруг — на главную">
          <span className="brand-mark"><CarFront size={20} strokeWidth={2.4} /></span>
          <span className="brand-name">автодруг<span>.</span></span>
        </a>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Основная навигация">
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#prices" onClick={closeMenu}>Цены</a>
          <a href="#gallery" onClick={closeMenu}>Наши работы</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>

        <div className="header-actions">
          <a className="header-phone" href="tel:+79033062027">
            <Phone size={16} />
            <span>+7 (903) 306-20-27</span>
          </a>
          <a className="button button-small button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
            Записаться <ArrowRight size={16} />
          </a>
        </div>

        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-dark">
          <div className="hero-image-wrap">
            <img src={heroImage} alt="Чёрный автомобиль в современном гараже" className="hero-image" />
          </div>
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow light"><span className="eyebrow-line" />Автосервис в Казани</div>
              <h1>Заботимся<br />о вашем <em>авто</em></h1>
              <p className="hero-description">Ремонтируем, восстанавливаем и возвращаем автомобилям уверенный внешний вид.</p>
              <div className="hero-buttons">
                <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Записаться на ремонт <ArrowUpRight size={18} />
                </a>
                <a className="button button-ghost" href="#services">Смотреть услуги <ArrowDownRight size={18} /></a>
              </div>
              <div className="hero-proof"><span className="hero-proof-dot" /><div><strong>Кузовной ремонт и покраска</strong><small>Казань · территория ГСК «Титан», 69</small></div></div>
            </div>
            <div className="hero-note"><span>01</span><span className="hero-note-rule" /><span>Профессиональный уход<br />за вашим автомобилем</span></div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Перейти к информации о сервисе"><span>листайте вниз</span><ChevronDown size={17} /></a>
        </section>

        <section className="intro section-light" id="about">
          <div className="container intro-grid reveal-on-scroll">
            <div className="section-label"><span>01</span><span className="label-line" />О сервисе</div>
            <div className="intro-content">
              <h2>Когда машина снова<br /><span>радует глаз.</span></h2>
              <p>Автодруг — это место, где автомобилю возвращают не только форму, но и характер. Работаем внимательно к деталям, говорим честно и отвечаем за результат.</p>
              <a className="text-link" href="#contacts">Познакомиться с нами <ArrowRight size={17} /></a>
            </div>
            <div className="intro-stats intro-location">
              <span className="location-kicker">Находимся в Казани</span>
              <strong>ГСК<br />«Титан», 69</strong>
              <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Построить маршрут <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="services section-cream" id="services">
          <div className="container">
            <div className="section-heading-row reveal-on-scroll">
              <div><div className="section-label"><span>02</span><span className="label-line" />Что делаем</div><h2>Всё, чтобы ваш<br /><span>автомобиль сиял.</span></h2></div>
              <p>От небольшой царапины до полного восстановления кузова — берёмся за задачи, которые требуют точности и опыта.</p>
            </div>
            <div className="service-grid reveal-on-scroll">
              {services.map(({ number, title, description, icon: Icon, image }) => (
                <article className="service-card" key={title}>
                  <div className="service-image"><img src={image} alt={title} loading="lazy" /><span className="service-number">{number}</span><span className="service-icon"><Icon size={20} /></span></div>
                  <div className="service-body"><h3>{title}</h3><p>{description}</p><a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Записаться на услугу: ${title}`}><ArrowUpRight size={18} /></a></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="price-section section-dark" id="prices">
          <div className="container price-grid reveal-on-scroll">
            <div className="price-intro"><div className="section-label light"><span>03</span><span className="label-line" />Стоимость работ</div><h2>Сначала осмотр,<br /><em>затем точная цена.</em></h2><p>Стоимость зависит от состояния автомобиля и объёма работ. Напишите нам, чтобы обсудить осмотр и расчёт.</p><a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer">Уточнить стоимость <ArrowRight size={17} /></a></div>
            <div className="price-list">
              {prices.map(({ title, note, price }) => <div className="price-row" key={title}><span className="price-check"><Check size={14} /></span><div><strong>{title}</strong><small>{note}</small></div><b>{price}</b></div>)}
              <div className="price-footnote"><BadgeCheck size={17} /> Точную стоимость сообщим после осмотра автомобиля</div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-light" id="gallery">
          <div className="container">
            <div className="section-heading-row gallery-heading reveal-on-scroll"><div><div className="section-label"><span>04</span><span className="label-line" />Результат</div><h2>Работа, которой<br /><span>хочется поделиться.</span></h2></div><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Обсудить ваш автомобиль <ArrowRight size={17} /></a></div>
            <div className="gallery-grid reveal-on-scroll">{gallery.map(({ image, label, className }) => <a className={`gallery-item ${className}`} href={image} target="_blank" rel="noreferrer" key={label}><img src={image} alt={label} loading="lazy" /><span>{label}<ArrowUpRight size={16} /></span></a>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contacts">
          <div className="container contact-grid reveal-on-scroll">
            <div className="contact-copy"><div className="section-label light"><span>05</span><span className="label-line" />Приезжайте</div><h2>Ваш автомобиль<br /><em>в хороших руках.</em></h2><p>Расскажите, что случилось — подскажем решение и запишем на удобное время.</p><a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Написать в WhatsApp</a></div>
            <div className="contact-details">
              <a className="contact-detail" href="tel:+79033062027"><span className="detail-icon"><PhoneCall size={19} /></span><span><small>Позвонить нам</small><strong>+7 (903) 306-20-27</strong></span><ArrowUpRight size={18} /></a>
              <a className="contact-detail" href="tel:+79872101326"><span className="detail-icon"><PhoneCall size={19} /></span><span><small>Дополнительный номер</small><strong>+7 (987) 210-13-26</strong></span><ArrowUpRight size={18} /></a>
              <div className="contact-detail"><span className="detail-icon"><MapPin size={19} /></span><span><small>Мы находимся</small><strong>территория ГСК «Титан», 69</strong></span></div>
              <div className="contact-detail"><span className="detail-icon"><Clock3 size={19} /></span><span><small>Работаем ежедневно</small><strong>09:00 — 20:00</strong></span></div>
              <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer"><Navigation size={17} /> Открыть в Яндекс Картах <ExternalLink size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#top"><span className="brand-mark"><CarFront size={18} strokeWidth={2.4} /></span><span className="brand-name">автодруг<span>.</span></span></a><p>Уход, которому доверяют.</p><span>© 2024 Автодруг</span></div></footer>
    </div>
  );
}

export default App;

