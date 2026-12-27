const slides = [
  {
    chapter: "ЗНАКОМСТВО", type: "cover",
    html: `<div class="hero-layout"><div><div class="kicker">ИНТЕРАКТИВНАЯ ПРЕЗЕНТАЦИЯ · 2027</div><h1>Презентации.<br><span class="accent-text">Идеи. Развитие.</span></h1><div class="hero-line"></div><p class="lead">История BoySlide — проекта о том, как создавать презентации самостоятельно, с помощью дизайна, ИИ и кода.</p><div class="pill-row"><span class="pill">Дизайн</span><span class="pill">PowerPoint</span><span class="pill">ИИ и код</span></div></div><div class="hero-orbit"><div class="orbit-ring"></div><div class="orbit-ring two"></div><div class="orbit-core">B</div><i class="orbit-dot d1"></i><i class="orbit-dot d2"></i><i class="orbit-dot d3"></i></div></div>`
  },
  {
    chapter: "ИНСТРУКЦИЯ", type: "normal",
    html: `<div class="kicker">ПЕРЕД НАЧАЛОМ</div><h2>Как смотреть презентацию</h2><p class="lead">Это интерактивная история. Управляйте просмотром самостоятельно — в удобном темпе.</p><div class="grid-3"><article class="info-card"><div class="card-number">01 / НАВИГАЦИЯ</div><h3>Назад и Далее</h3><p>Кнопки внизу переключают экраны. Можно вернуться к предыдущей части.</p></article><article class="info-card"><div class="card-number">02 / НАСТРОЙКИ</div><h3>Меню ⋮</h3><p>Меняйте тему и шрифт в любой момент. Содержание презентации останется прежним.</p></article><article class="info-card"><div class="card-number">03 / ПРОГРЕСС</div><h3>Ваш маршрут</h3><p>Полоса внизу показывает, сколько презентации уже пройдено.</p></article></div>`
  },
  {
    chapter: "НАСТРОЙКИ", type: "normal",
    html: `<div class="kicker">ВАШ КОМФОРТ</div><h2>Выберите оформление</h2><p class="lead">В меню ⋮ доступны четыре темы и четыре шрифта. Выбор можно изменить в любой момент.</p><div class="grid-2"><article class="info-card"><span class="tag">ТЕМА</span><h3>Светлая · Тёмная · Тёплая · Холодная</h3><p>Меняет цветовую атмосферу, сохраняя структуру и читаемость.</p></article><article class="info-card"><span class="tag">ШРИФТ</span><h3>Inter · Arial · Georgia · Roboto</h3><p>Меняет типографику во всех экранах презентации.</p></article></div><p class="status-label">Музыки в этой версии нет. Все настройки необязательны.</p>`
  },
  {
    chapter: "ЗАПУСК", type: "code",
    html: `<div class="kicker">СИСТЕМА BOYSLIDE</div><h2>Сначала — структура. Затем — дизайн.</h2><p class="body-copy">Небольшая визуальная демонстрация того, как код может стать частью процесса создания слайда.</p><div class="code-window"><div class="code-top"><i class="window-dot"></i><i class="window-dot"></i><i class="window-dot"></i><span>boyslide_slide.py</span></div><div class="code-body"><span class="code-line"><span class="code-purple">from</span> pptx <span class="code-purple">import</span> Presentation</span><span class="code-line"><span class="code-purple">from</span> pptx.util <span class="code-purple">import</span> Inches</span><span class="code-line">prs = Presentation()</span><span class="code-line">slide = prs.slides.add_slide(</span><span class="code-line">    prs.slide_layouts[<span class="code-orange">6</span>]</span><span class="code-line">)</span><span class="code-line"><span class="code-green"># Сетка, композиция и элементы слайда</span></span></div></div><p class="status-label">Демонстрационная анимация кода. Внутри Telegram Python не запускается.</p>`
  },
  {
    chapter: "ЗАПУСК", type: "build",
    html: `<div class="kicker">ОТ КОДА К КОМПОЗИЦИИ</div><h2>Слайд собирается из решений</h2><p class="body-copy">Фон задаёт атмосферу. Сетка организует пространство. Заголовок, текст и детали формируют единую композицию.</p><div class="build-board"><div class="build-grid"></div><div class="build-shape shape-a"></div><div class="build-shape shape-b"></div><div class="build-shape shape-c"></div><div class="build-shape shape-d"></div><div class="build-caption">Идея становится слайдом</div></div>`
  },
  {
    chapter: "КТО МЫ", type: "section",
    html: `<div class="kicker">ЧАСТЬ 01</div><h1>Кто <span class="accent-text">мы</span></h1><p class="lead">Сначала познакомимся с проектом: откуда появился BoySlide и чем он занимается сегодня.</p><div class="hero-line"></div><span class="pill">ИСТОРИЯ · СПЕЦИАЛИЗАЦИЯ · ПОДХОД</span>`
  },
  {
    chapter: "КТО МЫ", type: "normal",
    html: `<div class="kicker">BOYSLIDE TEACHING</div><h2>Проект о создании презентаций</h2><p class="lead">BoySlide — Telegram-проект, который объединяет презентационный дизайн, PowerPoint, искусственный интеллект и программирование.</p><div class="grid-3"><article class="info-card"><div class="card-number">01</div><h3>Создавать</h3><p>Разрабатывать слайды и цельные презентации.</p></article><article class="info-card"><div class="card-number">02</div><h3>Понимать</h3><p>Разбираться в структуре, визуальной иерархии и смысле.</p></article><article class="info-card"><div class="card-number">03</div><h3>Экспериментировать</h3><p>Использовать ИИ и код как инструменты работы.</p></article></div>`
  },
  {
    chapter: "КТО МЫ", type: "split",
    html: `<div class="kicker">ИДЕЯ ПРОЕКТА</div><div class="split"><div><h2>Не просто готовый шаблон</h2><p class="lead">Важно не только получить красивый слайд, но и понять, как он устроен и как создать собственный.</p></div><div class="info-card"><span class="tag">ПОДХОД BOYSLIDE</span><h3>Самостоятельно или через код</h3><p>Проект стремится показывать разные способы создания презентаций — на доступных человеку инструментах и устройствах.</p></div></div>`
  },
  {
    chapter: "КТО МЫ", type: "timeline",
    html: `<div class="kicker">ДВЕ КЛЮЧЕВЫЕ ДАТЫ</div><h2>Как всё начиналось</h2><div class="timeline"><div class="timeline-item"><div class="timeline-date">20 НОЯБРЯ 2026 · 22:09</div><h3>Появление BoySlide</h3><p>Старт личного проекта с открытыми перспективами. Специализация и концепция формировались постепенно.</p></div><div class="timeline-item"><div class="timeline-date">5 ДЕКАБРЯ 2026 · 20:52</div><h3>Новый этап создания</h3><p>Создан первый профессионально оформленный слайд с помощью ИИ и кода. Это стало важной точкой развития подхода.</p></div></div>`
  },
  {
    chapter: "О ЧЁМ МЫ", type: "section",
    html: `<div class="kicker">ЧАСТЬ 02</div><h1>О чём <span class="accent-text">мы</span></h1><p class="lead">У BoySlide три официальных направления. У каждого своя задача, но вместе они образуют единую систему.</p><div class="hero-line"></div><h3>Знания · Идеи · Актуальность</h3>`
  },
  {
    chapter: "О ЧЁМ МЫ", type: "normal",
    html: `<div class="kicker">НАПРАВЛЕНИЕ 01 · ГЛАВНОЕ</div><span class="tag">ЗНАНИЯ</span><h2>Образование и опыт</h2><p class="lead">Помогает учиться создавать презентации самостоятельно или с помощью кода.</p><div class="grid-3"><article class="info-card"><h3>SlideTeaching</h3><p>Объяснение принципов презентационного дизайна.</p></article><article class="info-card"><h3>Уроки и инструкции</h3><p>Пошаговые материалы и практические приёмы.</p></article><article class="info-card"><h3>Разборы</h3><p>Наблюдения о структуре, композиции и качестве слайдов.</p></article></div>`
  },
  {
    chapter: "О ЧЁМ МЫ", type: "normal",
    html: `<div class="kicker">НАПРАВЛЕНИЕ 02</div><span class="tag">ИДЕИ</span><h2>Отдел разработки</h2><p class="lead">Пространство для шаблонов, проектов и экспериментов — от идеи до визуального результата.</p><div class="grid-3"><article class="info-card"><h3>Шаблоны</h3><p>Готовые основы для создания собственных презентаций.</p></article><article class="info-card"><h3>Проекты</h3><p>Примеры работ и демонстрации возможностей.</p></article><article class="info-card"><h3>Эксперименты</h3><p>Проверка новых подходов, инструментов и идей.</p></article></div>`
  },
  {
    chapter: "О ЧЁМ МЫ", type: "normal",
    html: `<div class="kicker">НАПРАВЛЕНИЕ 03</div><span class="tag">АКТУАЛЬНОСТЬ</span><h2>Информационный блок</h2><p class="lead">Помогает следить за тем, что происходит в мире дизайна и технологий.</p><div class="grid-3"><article class="info-card"><h3>Новости</h3><p>События в дизайне, инструментах и цифровой среде.</p></article><article class="info-card"><h3>Факты и тренды</h3><p>Интересные наблюдения и изменения визуальной культуры.</p></article><article class="info-card"><h3>Авторский взгляд</h3><p>Комментарии и наблюдения о развитии BoySlide.</p></article></div>`
  },
  {
    chapter: "О ЧЁМ МЫ", type: "normal",
    html: `<div class="kicker">КАК НАПРАВЛЕНИЯ СВЯЗАНЫ</div><h2>Одна система — три задачи</h2><div class="grid-3"><article class="info-card"><div class="card-number">ЗНАНИЯ</div><h3>Помогают создавать</h3><p>Обучение даёт понимание принципов и инструментов.</p></article><article class="info-card"><div class="card-number">ИДЕИ</div><h3>Помогают развиваться</h3><p>Проекты и эксперименты превращают знания в практику.</p></article><article class="info-card"><div class="card-number">АКТУАЛЬНОСТЬ</div><h3>Помогает идти в ногу со временем</h3><p>Информация показывает новые возможности и контекст.</p></article></div>`
  },
  {
    chapter: "ЗАЧЕМ МЫ", type: "section",
    html: `<div class="kicker">ЧАСТЬ 03</div><h1>Зачем <span class="accent-text">мы</span></h1><p class="lead">Чтобы человек мог не только воспользоваться готовым решением, но и научиться создавать своё.</p><div class="hero-line"></div><span class="pill">ПОЛЬЗА · ФИЛОСОФИЯ · САМОСТОЯТЕЛЬНОСТЬ</span>`
  },
  {
    chapter: "ЗАЧЕМ МЫ", type: "normal",
    html: `<div class="kicker">ПОЛЬЗА ДЛЯ АУДИТОРИИ</div><h2>От готового результата — к собственным навыкам</h2><div class="grid-2"><article class="info-card"><span class="tag">МОЖНО ИСПОЛЬЗОВАТЬ</span><h3>Шаблоны и примеры</h3><p>Они помогают быстрее начать работу и увидеть варианты оформления.</p></article><article class="info-card"><span class="tag">МОЖНО ОСВОИТЬ</span><h3>Навыки и подходы</h3><p>Обучение помогает понимать решения и создавать презентации самостоятельно.</p></article></div>`
  },
  {
    chapter: "ЗАЧЕМ МЫ", type: "normal",
    html: `<div class="kicker">ФИЛОСОФИЯ ПРЕЗЕНТАЦИИ</div><h2>Красиво — не значит понятно</h2><p class="lead">Сильная презентация держится на трёх опорах.</p><div class="grid-3"><article class="info-card"><div class="card-number">01 / СТРУКТУРА</div><h3>Порядок мыслей</h3><p>Зритель понимает, куда ведёт рассказ и как связаны части.</p></article><article class="info-card"><div class="card-number">02 / СМЫСЛ</div><h3>Содержание</h3><p>Каждый экран несёт понятную мысль, а не заполняет пространство.</p></article><article class="info-card"><div class="card-number">03 / ДИЗАЙН</div><h3>Визуальная форма</h3><p>Оформление помогает привлечь внимание и облегчает восприятие.</p></article></div>`
  },
  {
    chapter: "ЗАЧЕМ МЫ", type: "split",
    html: `<div class="kicker">ИНСТРУМЕНТЫ И РЕЗУЛЬТАТ</div><div class="split"><div><h2>ИИ и код — не цель</h2><p class="lead">Неважно, создан ли слайд вручную, в PowerPoint или программно. Важно, насколько хорошо он решает задачу.</p></div><div class="info-card"><span class="tag">ПРИНЦИП</span><h3>Инструмент выбирают под задачу</h3><p>Технологии расширяют возможности, но не заменяют композицию, структуру и осмысленные решения.</p></div></div>`
  },
  {
    chapter: "КТО СЕЙЧАС МЫ", type: "section",
    html: `<div class="kicker">ЧАСТЬ 04</div><h1>Кто сейчас <span class="accent-text">мы</span></h1><p class="lead">Посмотрим на проект без преувеличений: что уже создано, что работает и что ещё предстоит улучшить.</p><div class="hero-line"></div><span class="pill">РЕЗУЛЬТАТЫ · ОПЫТ · ТОЧКА РОСТА</span>`
  },
  {
    chapter: "КТО СЕЙЧАС МЫ", type: "stats",
    html: `<div class="kicker">ТЕКУЩАЯ БАЗА ПРОЕКТА</div><h2>Уже есть основа для развития</h2><div class="grid-3"><article class="info-card"><div class="big-stat">7</div><div class="stat-label">шаблонов</div></article><article class="info-card"><div class="big-stat">5+</div><div class="stat-label">проектов</div></article><article class="info-card"><div class="big-stat">1</div><div class="stat-label">направление развития через ИИ и код</div></article></div><p class="status-label">Это заявленные результаты проекта на момент подготовки презентации, а не показатели аудитории.</p>`
  },
  {
    chapter: "КТО СЕЙЧАС МЫ", type: "normal",
    html: `<div class="kicker">ПРИМЕРЫ РАБОТ</div><h2>От шаблона до эксперимента</h2><div class="grid-3"><article class="info-card"><span class="tag">ШАБЛОНЫ</span><h3>Терракота · Мятный бриз · Лаванда</h3><p>Примеры готовых визуальных основ, которые можно использовать и адаптировать.</p></article><article class="info-card"><span class="tag">ПРЕЗЕНТАЦИИ</span><h3>Проекты BoySlide</h3><p>Практические работы, в которых проверяются композиция, структура и подача.</p></article><article class="info-card"><span class="tag">ТЕХНОЛОГИИ</span><h3>Python и ИИ</h3><p>Эксперименты с программным созданием слайдов и ускорением процесса.</p></article></div>`
  },
  {
    chapter: "КТО СЕЙЧАС МЫ", type: "split",
    html: `<div class="kicker">ЧЕСТНАЯ ТОЧКА РОСТА</div><div class="split"><div><h2>Проект развивается</h2><p class="lead">BoySlide уже имеет собственные материалы и направление, но система публикаций, узнаваемость и взаимодействие с аудиторией ещё требуют развития.</p></div><div class="info-card"><span class="tag">ЧТО УЛУЧШАТЬ</span><h3>Системность и качество</h3><p>Последовательный стиль, понятная навигация, регулярные полезные материалы и более сильные проекты.</p></div></div>`
  },
  {
    chapter: "КЕМ МЫ ХОТИМ СТАТЬ", type: "section",
    html: `<div class="kicker">ЧАСТЬ 05</div><h1>Кем мы хотим <span class="accent-text">стать</span></h1><p class="lead">2027 год — переход от отдельных публикаций и экспериментов к более цельной системе BoySlide.</p><div class="hero-line"></div><span class="pill">ПЛАНЫ · ЭТАПЫ · ПЕРСПЕКТИВЫ</span>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "roadmap",
    html: `<div class="kicker">ДОРОЖНАЯ КАРТА</div><h2>Пять направлений развития</h2><div class="roadmap"><div class="roadmap-step"><strong>ЯНВАРЬ</strong><p>Запуск нового светлого технологичного стиля.</p></div><div class="roadmap-step"><strong>СИСТЕМА</strong><p>Упорядочивание публикаций и трёх направлений.</p></div><div class="roadmap-step"><strong>КОНТЕНТ</strong><p>Развитие шаблонов и образовательных материалов.</p></div><div class="roadmap-step"><strong>ТЕХНОЛОГИИ</strong><p>Эксперименты с инструментами и идеей ИИ-помощника.</p></div><div class="roadmap-step"><strong>АУДИТОРИЯ</strong><p>Продвижение, обратная связь и возможные сотрудничества.</p></div></div><p class="status-label">Последовательность может уточняться по мере развития проекта.</p>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "normal",
    html: `<div class="kicker">ЭТАП 01 · ВИЗУАЛЬНАЯ СИСТЕМА</div><h2>Новый стиль BoySlide</h2><p class="lead">Переход к светлому технологичному оформлению с фиолетовым акцентом. Стиль должен поддерживать темы ИИ, программирования и презентационного дизайна.</p><div class="grid-3"><article class="info-card"><h3>Единый язык</h3><p>Узнаваемая типографика, палитра и графические элементы.</p></article><article class="info-card"><h3>Читаемость</h3><p>Чёткая иерархия и удобное восприятие на телефоне.</p></article><article class="info-card"><h3>Гибкость</h3><p>Система, подходящая для разных форматов публикаций.</p></article></div>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "normal",
    html: `<div class="kicker">ЭТАП 02–03 · СОДЕРЖАНИЕ</div><h2>Система публикаций и полезный контент</h2><div class="grid-2"><article class="info-card"><span class="tag">СИСТЕМА</span><h3>Три официальных направления</h3><p>Сохранить ясное разделение: обучение, разработка и информационные материалы. У каждой публикации — понятное место.</p></article><article class="info-card"><span class="tag">КОНТЕНТ</span><h3>Шаблоны и обучение</h3><p>Продолжать развивать библиотеку шаблонов, практические разборы и инструкции для самостоятельной работы.</p></article></div>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "normal",
    html: `<div class="kicker">ЭТАП 04 · ТЕХНОЛОГИИ</div><h2>Расширять способы создания</h2><p class="lead">Продолжать эксперименты с Python, ИИ и инструментами для презентаций. Отдельная перспективная идея — ИИ-помощник BoySlide.</p><div class="grid-2"><article class="info-card"><span class="tag">В РАЗВИТИИ</span><h3>Технологические эксперименты</h3><p>Проверка новых способов создавать, оформлять и демонстрировать презентации.</p></article><article class="info-card"><span class="tag">ПЕРСПЕКТИВА</span><h3>ИИ-помощник</h3><p>Возможный помощник, который рассказывает о BoySlide и помогает ориентироваться в материалах канала.</p></article></div>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "normal",
    html: `<div class="kicker">ЭТАП 05 · АУДИТОРИЯ</div><h2>Развивать не только число подписчиков</h2><p class="lead">Важна аудитория, которой действительно интересны материалы BoySlide и которая готова участвовать в развитии проекта.</p><div class="grid-3"><article class="info-card"><h3>Привлечение</h3><p>Пробовать новые площадки и форматы продвижения.</p></article><article class="info-card"><h3>Вовлечение</h3><p>Голосования, обсуждения и обратная связь.</p></article><article class="info-card"><h3>Узнаваемость</h3><p>Более сильные работы и возможные сотрудничества с другими каналами.</p></article></div><p class="status-label">Ориентир проекта — выйти за отметку 200 подписчиков. Это цель, а не обещанный результат.</p>`
  },
  {
    chapter: "ПЛАНЫ 2027", type: "normal",
    html: `<div class="kicker">ЧЕСТНЫЙ СТАТУС ПЛАНОВ</div><h2>Что уже решено, а что пока идея</h2><div class="grid-3"><article class="info-card"><span class="tag">ЗАПЛАНИРОВАНО</span><h3>Конкретные шаги</h3><p>Новый стиль, структура направлений и развитие контента.</p></article><article class="info-card"><span class="tag">В РАЗВИТИИ</span><h3>Текущая работа</h3><p>Технологические эксперименты и улучшение качества материалов.</p></article><article class="info-card"><span class="tag">ПЕРСПЕКТИВА</span><h3>Возможности</h3><p>ИИ-помощник, сотрудничества и новые форматы — без гарантии реализации.</p></article></div>`
  },
  {
    chapter: "ВАШЕ МНЕНИЕ", type: "question",
    html: `<div class="kicker">ВОПРОС К ЗРИТЕЛЮ</div><h2>Что вас больше всего притягивает к BoySlide?</h2><p class="lead">Выберите то, что интереснее всего именно вам.</p><div class="question-options"><button class="question-option" data-answer="Шаблоны">Шаблоны</button><button class="question-option" data-answer="Стиль">Стиль</button><button class="question-option" data-answer="Презентации">Презентации</button><button class="question-option" data-answer="Обучение">Обучение</button><button class="question-option" data-answer="Поддержать развитие BoySlide">Поддержать развитие BoySlide</button></div><p class="status-label" id="answerStatus">Выбор добровольный. Ответ никуда автоматически не отправляется.</p>`
  },
  {
    chapter: "ФИНАЛ", type: "final",
    html: `<div class="kicker">BOYSLIDE · 2027</div><h1>Создавать.<br><span class="accent-text">Учиться. Развиваться.</span></h1><p class="lead">BoySlide помогает осваивать создание презентаций, развивается сам и открыт к идеям своей аудитории.</p><div class="hero-line"></div><p class="body-copy">Спасибо, что познакомились с проектом. Продолжение — в BoySlide Teaching.</p><div class="final-actions"><a class="final-link primary" href="https://t.me/boyslide_teaching" target="_blank" rel="noopener">Вернуться в канал ↗</a><a class="final-link secondary" href="https://t.me/share/url?url=https%3A%2F%2Ft.me%2Fboyslide_teaching&text=Посмотри%20канал%20BoySlide%20Teaching" target="_blank" rel="noopener">Поделиться каналом ↗</a></div>`
  }
];

const app = document.getElementById("app");
const slideContent = document.getElementById("slideContent");
const chapterLabel = document.getElementById("chapterLabel");
const slideCounter = document.getElementById("slideCounter");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const settingsMenu = document.getElementById("settingsMenu");
const fullscreenButton = document.getElementById("fullscreenButton");

let currentSlide = 0;
let selectedAnswer = "";
let lastFocus = null;

function renderSlide() {
  const slide = slides[currentSlide];
  slideContent.innerHTML = slide.html;
  chapterLabel.textContent = slide.chapter;
  const total = slides.length;
  slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const percent = Math.round(((currentSlide + 1) / total) * 100);
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  prevButton.disabled = currentSlide === 0;
  nextButton.textContent = currentSlide === 0 ? "Начать" : currentSlide === total - 1 ? "В начало" : "Далее";
  nextButton.style.display = slide.type === "final" ? "none" : "inline-flex";
  if (slide.type === "question") bindQuestion();
  if (slide.type === "code") {
    // Re-trigger CSS reveal when returning to this screen.
    requestAnimationFrame(() => {
      slideContent.querySelectorAll(".code-line").forEach((line) => {
        line.style.animation = "none";
        void line.offsetWidth;
        line.style.animation = "";
      });
    });
  }
}

function goNext() {
  if (currentSlide === slides.length - 1) currentSlide = 0;
  else currentSlide = Math.min(currentSlide + 1, slides.length - 1);
  renderSlide();
}
function goPrevious() {
  currentSlide = Math.max(0, currentSlide - 1);
  renderSlide();
}
nextButton.addEventListener("click", goNext);
prevButton.addEventListener("click", goPrevious);

function openMenu() {
  lastFocus = document.activeElement;
  app.classList.add("menu-open");
  settingsMenu.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  closeMenu.focus();
}
function hideMenu() {
  app.classList.remove("menu-open");
  settingsMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  if (lastFocus) lastFocus.focus();
}
menuButton.addEventListener("click", openMenu);
closeMenu.addEventListener("click", hideMenu);
menuBackdrop.addEventListener("click", hideMenu);

document.querySelectorAll("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeChoice;
    document.body.dataset.theme = theme;
    document.querySelectorAll("[data-theme-choice]").forEach((item) => item.classList.toggle("active", item === button));
  });
});
document.querySelectorAll("[data-font-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    const font = button.dataset.fontChoice;
    const fonts = { Inter: "Inter, Arial, sans-serif", Arial: "Arial, sans-serif", Georgia: "Georgia, serif", Roboto: "Roboto, Arial, sans-serif" };
    document.documentElement.style.setProperty("--font", fonts[font]);
    document.querySelectorAll("[data-font-choice]").forEach((item) => item.classList.toggle("active", item === button));
  });
});

async function requestFullscreen() {
  const tg = window.Telegram && window.Telegram.WebApp;
  try {
    if (tg && typeof tg.requestFullscreen === "function") {
      tg.requestFullscreen();
      if (typeof tg.expand === "function") tg.expand();
      fullscreenButton.textContent = "✓ Запрос отправлен";
      return;
    }
    const target = document.documentElement;
    if (target.requestFullscreen) {
      await target.requestFullscreen();
      fullscreenButton.textContent = "✓ Полный экран включён";
    } else {
      fullscreenButton.textContent = "Недоступно на этом устройстве";
    }
  } catch (error) {
    fullscreenButton.textContent = "Режим недоступен";
  }
}
fullscreenButton.addEventListener("click", requestFullscreen);

function bindQuestion() {
  const buttons = slideContent.querySelectorAll("[data-answer]");
  const status = document.getElementById("answerStatus");
  buttons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.answer === selectedAnswer);
    button.addEventListener("click", () => {
      selectedAnswer = button.dataset.answer;
      buttons.forEach((item) => item.classList.toggle("selected", item === button));
      status.textContent = selectedAnswer === "Поддержать развитие BoySlide"
        ? "Спасибо! Поддержка добровольная: можно поделиться каналом, порекомендовать его или оставить реакцию."
        : `Вы выбрали: «${selectedAnswer}». Спасибо за ответ! Он остаётся на этом устройстве и автоматически никуда не отправляется.`;
    });
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.classList.contains("menu-open")) hideMenu();
  if (event.key === "ArrowRight" && !app.classList.contains("menu-open")) goNext();
  if (event.key === "ArrowLeft" && !app.classList.contains("menu-open")) goPrevious();
});

const tg = window.Telegram && window.Telegram.WebApp;
if (tg) {
  try {
    tg.ready();
    tg.expand();
    if (tg.setHeaderColor) tg.setHeaderColor("bg_color");
    if (tg.setBackgroundColor) tg.setBackgroundColor("#f7f4ff");
  } catch (error) {
    // The presentation remains usable if Telegram WebApp methods are unavailable.
  }
}

renderSlide();
