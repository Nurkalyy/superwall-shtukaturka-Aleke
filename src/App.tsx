/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Ruler, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Instagram, 
  Phone, 
  MessageCircle, 
  MapPin, 
  ChevronRight, 
  CheckCircle2,
  Menu,
  X,
  Calculator,
  Clock,
  Hammer,
  Moon,
  Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const COLORS = {
  graphite: '#18181b', // zinc-900
  accent: '#f97316',   // orange-500
  white: '#ffffff',
  gray: '#71717a'      // zinc-500
};

const NAV_LINKS = [
  { name: 'advantages', href: '#advantages' },
  { name: 'portfolio', href: '#portfolio' },
  { name: 'beforeAfter', href: '#before-after' },
  { name: 'steps', href: '#steps' },
  { name: 'testimonials', href: '#testimonials' },
  { name: 'calculator', href: '#calculator' },
];

const TRANSLATIONS = {
  ru: {
    advantages: 'Преимущества',
    portfolio: 'Портфолио',
    beforeAfter: 'До/После',
    steps: 'Этапы',
    testimonials: 'Отзывы',
    calculator: 'Калькулятор',
    surveyor: 'Замерщик',
    callSurveyor: 'Вызвать замерщика',
    heroBadge: 'Бишкек • ПСО • Частные дома',
    heroTitle1: 'Машинная штукатурка:',
    heroTitle2: 'Стены под обои',
    heroTitle3: 'за 5 дней',
    heroDesc: 'Экономим до 30% на материалах. Идеальная геометрия и углы 90°. Глянцевание позволяет клеить обои без шпаклевки.',
    writeWhatsApp: 'Написать в WhatsApp',
    objectsCount: '500+ объектов',
    objectsCity: 'сдано в Бишкеке',
    whyUs: 'Почему выбирают нас',
    adv1Title: 'Углы 90°',
    adv1Desc: 'Лазерная точность. Идеально для установки кухонных гарнитуров, встроенных шкафов и душевых кабин — никаких щелей и перекосов.',
    adv2Title: 'Без шпаклевки',
    adv2Desc: 'Технология глянцевания делает стены идеально гладкими. Вы экономите на материалах, так как стены сразу готовы под поклейку обоев.',
    adv3Title: 'Чистота',
    adv3Desc: 'Мы бережно относимся к вашему имуществу. Оклеиваем окна, двери и радиаторы защитной пленкой, а после работы вывозим весь мусор.',
    adv4Title: 'Немецкое качество',
    adv4Desc: 'Работаем на смесях Knauf и немецком оборудовании PFT G4. Это гарантирует прочность покрытия и отсутствие трещин на долгие годы.',
    ourWorks: 'Наши работы',
    worksDesc: 'Реальные объекты в лучших ЖК Бишкека',
    viewInstagram: 'Смотреть в Instagram',
    resultBeforeAfter: 'Результат До и После',
    resultDesc: 'Посмотрите, как преображаются стены после нашей работы',
    before: 'До',
    after: 'После',
    ba1Title: 'Подготовка и результат',
    ba1Desc: 'От голого кирпича до идеально гладкой поверхности под обои за 3 дня.',
    ba2Title: 'Идеальная геометрия',
    ba2Desc: 'Выравнивание сложных углов и откосов с лазерной точностью.',
    ba3Title: 'Глянцевание',
    ba3Desc: 'Поверхность настолько гладкая, что не требует шпаклевки.',
    howWeWork: 'Как мы работаем',
    workDesc: 'Прозрачный процесс от замера до сдачи',
    step1: 'Замер',
    step1Desc: 'Бесплатный выезд, расчет сметы и консультация.',
    step2: 'Подготовка',
    step2Desc: 'Оклейка окон, дверей, установка маяков.',
    step3: 'Нанесение',
    step3Desc: 'Машинное нанесение смеси под давлением.',
    step4: 'Глянцевание',
    step4Desc: 'Затирка поверхности до зеркального блеска.',
    step5: 'Сдача',
    step5Desc: 'Уборка мусора и подписание акта приемки.',
    calcTitle: 'Узнайте стоимость',
    calcTitleAccent: 'за 1 минуту',
    calcDesc: 'Введите примерную площадь стен, чтобы получить предварительный расчет стоимости работ и материалов.',
    wallArea: 'Площадь стен (м²)',
    areaPlaceholder: 'Например: 150',
    workOnly: 'Работы',
    withMaterial: 'С материалом',
    priceFrom: 'от',
    som: 'сом',
    getEstimate: 'Получить точную смету',
    freeDates: 'Свободные даты',
    nextEntry: 'Ближайшая запись: через 3 дня',
    clientReviews: 'Отзывы наших клиентов',
    footerDesc: 'Профессиональная машинная штукатурка в Бишкеке. Создаем идеальную основу для вашего уютного дома. Гарантия качества на каждом этапе.',
    navigation: 'Навигация',
    contacts: 'Контакты',
    address: 'г. Бишкек, ул. Льва Толстого 126',
    allRights: 'Все права защищены',
    privacy: 'Политика конфиденциальности',
    offer: 'Публичная оферта',
  },
  kg: {
    advantages: 'Артыкчылыктар',
    portfolio: 'Портфолио',
    beforeAfter: 'Чейин/Кийин',
    steps: 'Этаптар',
    testimonials: 'Пикирлер',
    calculator: 'Калькулятор',
    surveyor: 'Ченөөчү',
    callSurveyor: 'Ченөөчүнү чакыруу',
    heroBadge: 'Бишкек • ПСО • Жеке үйлөр',
    heroTitle1: 'Машиналык шыбак:',
    heroTitle2: 'Обои үчүн дубалдар',
    heroTitle3: '5 күндө',
    heroDesc: 'Материалдардан 30% чейин үнөмдөйбүз. Идеалдуу геометрия жана 90° бурчтар. Глянцевание обоилорду шпаклевкасыз чаптоого мүмкүндүк берет.',
    writeWhatsApp: 'WhatsApp-ка жазуу',
    objectsCount: '500+ объект',
    objectsCity: 'Бишкекте тапшырылды',
    whyUs: 'Эмне үчүн бизди тандашат',
    adv1Title: '90° бурчтар',
    adv1Desc: 'Лазердик тактык. Ашкана гарнитурларын, орнотулган шкафтарды жана душ кабиналарын орнотуу үчүн идеалдуу — эч кандай жылчыктар жана кыйшаюулар жок.',
    adv2Title: 'Шпаклевкасыз',
    adv2Desc: 'Глянцевание технологиясы дубалдарды идеалдуу жылмакай кылат. Сиз материалдардан үнөмдөйсүз, анткени дубалдар дароо обои чаптоого даяр.',
    adv3Title: 'Тазалык',
    adv3Desc: 'Биз сиздин мүлкүңүзгө аяр мамиле жасайбыз. Терезелерди, эшиктерди жана радиаторлорду коргоочу пленка менен каптайбыз, ал эми жумуштан кийин бардык таштандыларды чыгарабыз.',
    adv4Title: 'Немис сапаты',
    adv4Desc: 'Knauf аралашмалары жана немис PFT G4 жабдуулары менен иштейбиз. Бул жабуунун бекемдигин жана көп жылдар бою жаракалардын жоктугун кепилдейт.',
    ourWorks: 'Биздин иштер',
    worksDesc: 'Бишкектин мыкты турак жай комплекстериндеги реалдуу объекттер',
    viewInstagram: 'Instagram-дан көрүү',
    resultBeforeAfter: 'Чейин жана Кийин жыйынтыгы',
    resultDesc: 'Биздин иштен кийин дубалдар кандай өзгөрөрүн көрүңүз',
    before: 'Чейин',
    after: 'Кийин',
    ba1Title: 'Даярдоо жана жыйынтык',
    ba1Desc: 'Жылаңач кирпичтен обои үчүн идеалдуу жылмакай бетке чейин 3 күндө.',
    ba2Title: 'Идеалдуу геометрия',
    ba2Desc: 'Татаал бурчтарды жана капталдарды лазердик тактык менен түздөө.',
    ba3Title: 'Глянцевание',
    ba3Desc: 'Бет ушунчалык жылмакай болгондуктан, шпаклевканы талап кылбайт.',
    howWeWork: 'Биз кандай иштейбиз',
    workDesc: 'Ченөөдөн баштап тапшырууга чейинки ачык процесс',
    step1: 'Ченөө',
    step1Desc: 'Акысыз келүү, сметаны эсептөө жана консультация.',
    step2: 'Даярдоо',
    step2Desc: 'Терезелерди, эшиктерди каптоо, маяктарды орнотуу.',
    step3: 'Сүйкөө',
    step3Desc: 'Аралашманы басым астында машина менен сүйкөө.',
    step4: 'Глянцевание',
    step4Desc: 'Бетти күзгүдөй жылтыраганга чейин сүрүү.',
    step5: 'Тапшыруу',
    step5Desc: 'Таштандыларды тазалоо жана кабыл алуу актысына кол коюу.',
    calcTitle: 'Баасын билиңиз',
    calcTitleAccent: '1 мүнөттө',
    calcDesc: 'Жумуштун жана материалдардын баасын алдын ала эсептөө үчүн дубалдардын болжолдуу аянтын киргизиңиз.',
    wallArea: 'Дубалдын аянты (м²)',
    areaPlaceholder: 'Мисалы: 150',
    workOnly: 'Иштер',
    withMaterial: 'Материал менен',
    priceFrom: 'баштап',
    som: 'сом',
    getEstimate: 'Так сметаны алуу',
    freeDates: 'Бош күндөр',
    nextEntry: 'Жакынкы жазылуу: 3 күндөн кийин',
    clientReviews: 'Кардарларыбыздын пикирлери',
    footerDesc: 'Бишкектеги профессионалдык машиналык шыбак. Сиздин жайлуу үйүңүз үчүн идеалдуу негиз түзөбүз. Ар бир этапта сапат кепилдиги.',
    navigation: 'Навигация',
    contacts: 'Байланыштар',
    address: 'Бишкек ш., Лев Толстой көч. 126',
    allRights: 'Бардык укуктар корголгон',
    privacy: 'Купуялык саясаты',
    offer: 'Коомдук оферта',
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<'ru' | 'kg'>('ru');
  const [darkMode, setDarkMode] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-white dark:bg-[#0a192f] text-zinc-900 dark:text-white font-sans selection:bg-orange-100 dark:selection:bg-[#b7410e]/30 selection:text-orange-600 dark:selection:text-[#b7410e] transition-colors duration-300">
        {/* Header */}
        <header 
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled 
              ? (darkMode ? 'bg-[#0a192f]/90 backdrop-blur-md shadow-lg py-3' : 'bg-white/90 backdrop-blur-md shadow-sm py-3') 
              : 'bg-transparent py-5'
          }`}
        >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex items-center justify-center border border-zinc-100">
              <img 
                src="https://i.postimg.cc/T5MxbTMd/Screenshot-2026-02-25-at-5-09-06-PM.png" 
                alt="Super Wall Logo" 
                className="w-full h-full object-contain p-0.5"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://picsum.photos/seed/plaster/100/100";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter uppercase italic leading-none">
                Super<span className="text-orange-500 dark:text-[#b7410e]">Wall</span>
              </span>
              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mt-1 leading-none">
                {lang === 'ru' ? 'штукатурка стен' : 'дубал шыбоо'}
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1 mr-2">
              <button 
                onClick={() => setLang('ru')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${lang === 'ru' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-500 dark:text-[#b7410e]' : 'text-zinc-400'}`}
              >
                RU
              </button>
              <button 
                onClick={() => setLang('kg')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${lang === 'kg' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-500 dark:text-[#b7410e]' : 'text-zinc-400'}`}
              >
                KG
              </button>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-orange-500 dark:hover:text-[#b7410e] transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-semibold uppercase tracking-wider hover:text-orange-500 dark:hover:text-[#b7410e] transition-colors"
              >
                {t[link.name as keyof typeof t]}
              </a>
            ))}
            <a 
              href="https://wa.me/996700000000" // Placeholder number
              className="bg-zinc-900 dark:bg-[#b7410e] text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide hover:bg-orange-500 dark:hover:bg-[#d94e12] transition-all transform hover:scale-105 active:scale-95"
            >
              {t.surveyor}
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-[#0a192f] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <div className="flex items-center justify-center gap-4 self-center mb-4">
                <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
                  <button 
                    onClick={() => setLang('ru')}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${lang === 'ru' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-500 dark:text-[#b7410e]' : 'text-zinc-400'}`}
                  >
                    РУССКИЙ
                  </button>
                  <button 
                    onClick={() => setLang('kg')}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${lang === 'kg' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-500 dark:text-[#b7410e]' : 'text-zinc-400'}`}
                  >
                    КЫРГЫЗЧА
                  </button>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                >
                  {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                </button>
              </div>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-2xl font-black uppercase italic tracking-tighter"
                >
                  {t[link.name as keyof typeof t]}
                </a>
              ))}
              <a 
                href="https://wa.me/996700000000"
                className="bg-orange-500 dark:bg-[#b7410e] text-white py-4 rounded-xl text-lg font-bold uppercase"
              >
                {t.callSurveyor}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=1920" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-white/30 dark:bg-[#0a192f]/60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent dark:from-[#0a192f] dark:via-[#0a192f]/70 dark:to-transparent"></div>
        </div>

        <div className="absolute top-0 left-0 w-full z-0 opacity-10 dark:opacity-20 pointer-events-none overflow-hidden">
          <div className="text-[17.5vw] font-black italic leading-none select-none tracking-tighter text-left w-full -ml-[2vw] dark:text-white">SUPERWALL</div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-orange-100 dark:bg-[#b7410e]/20 text-orange-600 dark:text-[#b7410e] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                {t.heroBadge}
              </span>
              <motion.h1 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.15,
                      delayChildren: 0.2
                    }
                  }
                }}
                className="text-5xl md:text-7xl font-black italic uppercase leading-[0.9] tracking-tighter mb-8"
              >
                <motion.span 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="block"
                >
                  {t.heroTitle1}
                </motion.span>
                <motion.span 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="block text-orange-500 dark:text-[#b7410e]"
                >
                  {t.heroTitle2}
                </motion.span>
                <motion.span 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="block"
                >
                  {t.heroTitle3}
                </motion.span>
              </motion.h1>
              <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-xl mb-10 leading-relaxed">
                {t.heroDesc}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/996700000000"
                  className="flex items-center justify-center gap-2 bg-zinc-900 dark:bg-[#b7410e] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wide hover:bg-orange-500 dark:hover:bg-[#d94e12] transition-all group"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.writeWhatsApp}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center gap-3 px-4">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-[#0a192f] bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i+10}/100/100`} alt="Client" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="text-zinc-900 dark:text-white font-bold block">{t.objectsCount}</span>
                    {t.objectsCity}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section id="advantages" className="py-20 bg-zinc-50 dark:bg-[#112240]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
              {lang === 'ru' ? (
                <>Почему выбирают <span className="text-orange-500 dark:text-[#b7410e]">нас</span></>
              ) : (
                <>Эмне үчүн бизди <span className="text-orange-500 dark:text-[#b7410e]">тандашат</span></>
              )}
            </h2>
            <div className="w-20 h-1.5 bg-orange-500 dark:bg-[#b7410e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Ruler className="w-8 h-8" />,
                title: t.adv1Title,
                desc: t.adv1Desc
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: t.adv2Title,
                desc: t.adv2Desc
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: t.adv3Title,
                desc: t.adv3Desc
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: t.adv4Title,
                desc: t.adv4Desc
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-[#1d2d44] p-8 rounded-2xl shadow-sm border border-zinc-100 dark:border-white/5 transition-all"
              >
                <div className="text-orange-500 dark:text-[#b7410e] mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold uppercase italic tracking-tight mb-3">{item.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="portfolio" className="py-20 bg-white dark:bg-[#0a192f]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
                {lang === 'ru' ? (
                  <>Наши <span className="text-orange-500 dark:text-[#b7410e]">работы</span></>
                ) : (
                  <>Биздин <span className="text-orange-500 dark:text-[#b7410e]">иштер</span></>
                )}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400">{t.worksDesc}</p>
            </div>
            <a 
              href="https://instagram.com/super__wall" 
              className="flex items-center gap-2 text-orange-500 dark:text-[#b7410e] font-bold uppercase text-sm tracking-widest hover:underline"
            >
              <Instagram className="w-5 h-5" />
              {t.viewInstagram}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "ЖК Авангард Сити", img: "https://picsum.photos/seed/build1/800/600" },
              { name: "ЖК Victory", img: "https://picsum.photos/seed/build2/800/600" },
              { name: "ЖК Ихлас", img: "https://picsum.photos/seed/build3/800/600" },
              { name: "ЖК Элит Хаус", img: "https://picsum.photos/seed/build4/800/600" },
              { name: "Частный дом (Орто-Сай)", img: "https://picsum.photos/seed/build5/800/600" },
              { name: "ЖК Royal", img: "https://picsum.photos/seed/build6/800/600" },
            ].map((item, idx) => (
              <div key={idx} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-bold uppercase italic tracking-tight">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section id="before-after" className="py-20 bg-zinc-50 dark:bg-[#112240]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
              {lang === 'ru' ? (
                <>Результат <span className="text-orange-500 dark:text-[#b7410e]">До и После</span></>
              ) : (
                <>Жыйынтык <span className="text-orange-500 dark:text-[#b7410e]">Чейин жана Кийин</span></>
              )}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">{t.resultDesc}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: t.ba1Title,
                desc: t.ba1Desc,
                before: "https://picsum.photos/seed/before1/600/400",
                after: "https://picsum.photos/seed/after1/600/400"
              },
              {
                title: t.ba2Title,
                desc: t.ba2Desc,
                before: "https://picsum.photos/seed/before2/600/400",
                after: "https://picsum.photos/seed/after2/600/400"
              },
              {
                title: t.ba3Title,
                desc: t.ba3Desc,
                before: "https://picsum.photos/seed/before3/600/400",
                after: "https://picsum.photos/seed/after3/600/400"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-[#1d2d44] rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-white/5">
                <div className="grid grid-cols-2 gap-1 bg-zinc-200 dark:bg-zinc-800">
                  <div className="relative aspect-[3/4]">
                    <img src={item.before} alt={t.before} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-2 left-2 bg-black/50 text-white text-[10px] font-bold uppercase px-2 py-1 rounded">{t.before}</div>
                  </div>
                  <div className="relative aspect-[3/4]">
                    <img src={item.after} alt={t.after} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-2 right-2 bg-orange-500 dark:bg-[#b7410e] text-white text-[10px] font-bold uppercase px-2 py-1 rounded">{t.after}</div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold uppercase italic tracking-tight mb-2">{item.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="steps" className="py-20 bg-zinc-900 dark:bg-[#0a192f] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
              {lang === 'ru' ? (
                <>Как мы <span className="text-orange-500 dark:text-[#b7410e]">работаем</span></>
              ) : (
                <>Биз кандай <span className="text-orange-500 dark:text-[#b7410e]">иштейбиз</span></>
              )}
            </h2>
            <p className="text-zinc-400">{t.workDesc}</p>
          </div>

          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-zinc-800 dark:bg-zinc-700 -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
              {[
                { step: "01", title: t.step1, desc: t.step1Desc, icon: <Ruler className="w-6 h-6" /> },
                { step: "02", title: t.step2, desc: t.step2Desc, icon: <ShieldCheck className="w-6 h-6" /> },
                { step: "03", title: t.step3, desc: t.step3Desc, icon: <Zap className="w-6 h-6" /> },
                { step: "04", title: t.step4, desc: t.step4Desc, icon: <Sparkles className="w-6 h-6" /> },
                { step: "05", title: t.step5, desc: t.step5Desc, icon: <CheckCircle2 className="w-6 h-6" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-full bg-zinc-800 dark:bg-[#1d2d44] border-2 border-orange-500 dark:border-[#b7410e] flex items-center justify-center text-orange-500 dark:text-[#b7410e] transition-all duration-500 group-hover:bg-orange-500 dark:group-hover:bg-[#b7410e] group-hover:text-white shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-orange-500 dark:bg-[#b7410e] text-white flex items-center justify-center text-xs font-black italic border-2 border-zinc-900 dark:border-[#0a192f]">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold uppercase italic mb-3 group-hover:text-orange-500 dark:group-hover:text-[#b7410e] transition-colors">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calculator / CTA Block */}
      <section id="calculator" className="py-20 bg-white dark:bg-[#0a192f]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-zinc-50 dark:bg-[#112240] rounded-[2rem] p-8 md:p-16 border border-zinc-100 dark:border-white/5 flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-6">
                {t.calcTitle} <br />
                <span className="text-orange-500 dark:text-[#b7410e]">{t.calcTitleAccent}</span>
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8 text-lg">
                {t.calcDesc}
              </p>
              
              <div className="space-y-6 mb-10">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">{t.wallArea}</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      placeholder={t.areaPlaceholder} 
                      className="w-full bg-white dark:bg-[#1d2d44] border border-zinc-200 dark:border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-[#b7410e] transition-all font-bold"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">м²</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-[#1d2d44] p-4 rounded-xl border border-zinc-200 dark:border-white/10 text-center">
                    <span className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">{t.workOnly}</span>
                    <span className="text-xl font-black italic">{t.priceFrom} 250 {t.som}</span>
                  </div>
                  <div className="bg-white dark:bg-[#1d2d44] p-4 rounded-xl border border-zinc-200 dark:border-white/10 text-center">
                    <span className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">{t.withMaterial}</span>
                    <span className="text-xl font-black italic text-orange-500 dark:text-[#b7410e]">{t.priceFrom} 550 {t.som}</span>
                  </div>
                </div>
              </div>

              <a 
                href="https://wa.me/996700000000"
                className="w-full flex items-center justify-center gap-3 bg-zinc-900 dark:bg-[#b7410e] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 dark:hover:bg-[#d94e12] transition-all shadow-lg shadow-zinc-200 dark:shadow-none"
              >
                <Calculator className="w-6 h-6" />
                {t.getEstimate}
              </a>
            </div>

            <div className="flex-1 w-full lg:w-auto">
              <div className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-[4/5] shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/worker/800/1000" 
                  alt="Super Wall Worker" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-[#1d2d44]/90 backdrop-blur p-6 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-500 dark:bg-[#b7410e] flex items-center justify-center text-white">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase text-zinc-400">{t.freeDates}</span>
                      <span className="text-sm font-bold text-zinc-900 dark:text-white">{t.nextEntry}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white dark:bg-[#0a192f]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
              {lang === 'ru' ? (
                <>Отзывы наших <span className="text-orange-500 dark:text-[#b7410e]">клиентов</span></>
              ) : (
                <>Кардарларыбыздын <span className="text-orange-500 dark:text-[#b7410e]">пикирлери</span></>
              )}
            </h2>
            <div className="w-20 h-1.5 bg-orange-500 dark:bg-[#b7410e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: lang === 'ru' ? "Айбек" : "Айбек",
                role: lang === 'ru' ? "Владелец квартиры в ЖК Авангард" : "Авангард ТЖКдагы батирдин ээси",
                text: lang === 'ru' ? "Сделали все очень быстро и качественно. Углы действительно 90 градусов, мебель встала идеально. Рекомендую!" : "Баарын абдан тез жана сапаттуу жасашты. Бурчтары чындыгында эле 90 градус, эмеректер идеалдуу орноду. Сунуштайм!",
                img: "https://picsum.photos/seed/user1/100/100"
              },
              {
                name: lang === 'ru' ? "Марина" : "Марина",
                role: lang === 'ru' ? "Владелица дома в Орто-Сае" : "Орто-Сайдагы үй ээси",
                text: lang === 'ru' ? "Очень довольна результатом. Стены гладкие, обои поклеили сразу без шпаклевки. Сэкономили кучу времени и денег." : "Жыйынтыгына абдан ыраазымын. Дубалдар жылмакай, обоилорду дароо шпаклевкасыз чаптадык. Көп убакытты жана акчаны үнөмдөдүк.",
                img: "https://picsum.photos/seed/user2/100/100"
              },
              {
                name: lang === 'ru' ? "Эрмек" : "Эрмек",
                role: lang === 'ru' ? "Владелец квартиры в ЖК Ихлас" : "Ихлас ТЖКдагы батирдин ээси",
                text: lang === 'ru' ? "Профессиональный подход. Все окна и двери закрыли пленкой, после работы убрали весь мусор. Приятно иметь дело." : "Профессионалдык мамиле. Бардык терезелерди жана эшиктерди пленка менен жабышты, жумуштан кийин бардык таштандыларды тазалашты. Иштешүү жагымдуу болду.",
                img: "https://picsum.photos/seed/user3/100/100"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-zinc-50 dark:bg-[#112240] p-8 rounded-3xl border border-zinc-100 dark:border-white/5 relative"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-orange-500 dark:border-[#b7410e]">
                    <img src={testimonial.img} alt={testimonial.name} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg italic uppercase tracking-tight">{testimonial.name}</h4>
                    <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300 italic leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="absolute bottom-4 right-8 text-6xl text-orange-500/10 dark:text-[#b7410e]/10 font-serif select-none">”</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 dark:bg-[#0a192f] text-white pt-20 pb-10 border-t border-zinc-800 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center border border-zinc-100">
                  <img 
                    src="https://i.postimg.cc/T5MxbTMd/Screenshot-2026-02-25-at-5-09-06-PM.png" 
                    alt="Super Wall Logo" 
                    className="w-full h-full object-contain p-1"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://picsum.photos/seed/plaster/100/100";
                    }}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tighter uppercase italic leading-none">
                    Super<span className="text-orange-500 dark:text-[#b7410e]">Wall</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mt-1.5 leading-none">
                    {lang === 'ru' ? 'штукатурка стен' : 'дубал шыбоо'}
                  </span>
                </div>
              </div>
              <p className="text-zinc-400 max-w-sm mb-8 leading-relaxed">
                {t.footerDesc}
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/super__wall" className="w-10 h-10 rounded-full bg-zinc-800 dark:bg-[#1d2d44] flex items-center justify-center hover:bg-orange-500 dark:hover:bg-[#b7410e] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 dark:bg-[#1d2d44] flex items-center justify-center hover:bg-orange-500 dark:hover:bg-[#b7410e] transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500 dark:text-[#b7410e] mb-6">{t.navigation}</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} onClick={(e) => scrollToSection(e, link.href)} className="hover:text-white transition-colors">{t[link.name as keyof typeof t]}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500 dark:text-[#b7410e] mb-6">{t.contacts}</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 dark:text-[#b7410e] shrink-0" />
                  <span>{t.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-500 dark:text-[#b7410e] shrink-0" />
                  <span>+996 700 000 000</span>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-orange-500 dark:text-[#b7410e] shrink-0" />
                  <span>@super__wall</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-800 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-xs">
              © {new Date().getFullYear()} Super Wall. {t.allRights}.
            </p>
            <div className="flex gap-6 text-xs text-zinc-500">
              <a href="#" className="hover:text-white">{t.privacy}</a>
              <a href="#" className="hover:text-white">{t.offer}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Mobile) */}
      <a 
        href="https://wa.me/996700000000"
        className="fixed bottom-6 right-6 z-50 md:hidden w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl animate-bounce"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
      </div>
    </div>
  );
}
