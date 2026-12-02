> **Archived. Kept only as a record of what the Lovable draft v2.4 proposed.**
> It is not a specification or an implementation guide: `docs/SPEC.md` (v2.5)
> and the code in `src/` win wherever they differ. Do not copy the code or
> follow the steps below. The draft hard-codes the petition URL, dates and
> copy, uses physical (`left`/`right`) directions, and its video IDs, credits
> and some facts are unverified placeholders.

# Tahana Merkazit: Astro Components & Styles (Specification v2.4)

Комплект модульных Astro-компонентов и стилей для репозитория `tahana-tarbutit-hadasha.github.io` (Astro 5/6 + Tailwind CSS), полностью соответствующий спецификации **v2.4**.

---

## 1. Структура файлов в проекте

```text
src/
├── components/
│   ├── Hero.astro                  # Первый экран с крупным липким фото, floating switch и CTA [16,000]
│   ├── SmartStickyCta.astro        # Умный стики-CTA (появляется только при скролле вверх)
│   ├── ArgumentsGrid.astro         # Блок 01/02/03 в швейцарской сетке + 5 требований
│   ├── AmbientVideoSpacer.astro    # Бесшовный беззвучный видео-луп разделитель с монументальным воздухом
│   ├── TypographicTimeline.astro   # Чисто типографический двунаправленный таймлайн с фокусом на 16 дек 2026
│   ├── ShuffleGallery.astro        # Случайная горизонтальная фотолента + полноэкранный лайтбокс
│   ├── PhotoMarginFragment.astro   # Динамически проявляющийся фрагмент фактуры станции на полях
│   ├── YouTubeCarousel.astro       # Горизонтальная карусель YouTube с автозапуском без звука
│   ├── FinalSign.astro             # Финальный манифест и кнопка подписи
│   └── Footer.astro                # Источники, копирайты и архивный колофон
├── layouts/
│   └── Layout.astro                # Главный макет (RTL/LTR, метатеги, шрифты, базовые цвета)
├── pages/
│   ├── index.astro                 # Главная страница (иврит, RTL)
│   └── en/index.astro              # Английская версия (LTR)
└── styles/
    └── global.css                  # Цветовые переменные, швейцарская сетка, CSS scroll-snap
```

---

## 2. Стили и конфигурация

### `src/styles/global.css`
```css
@import "tailwindcss";

:root {
  --color-cream: #FAF8F3;
  --color-ink: #101010;
  --color-accent: #C83226; /* Архитектурный кирпич */
  --color-muted: #66645E;
  --color-border: rgba(16, 16, 16, 0.15);
}

html {
  background-color: var(--color-cream);
  color: var(--color-ink);
  scroll-behavior: smooth;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}

/* Scroll-snap утилиты */
.snap-x-mandatory {
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.snap-card {
  scroll-snap-align: start;
  scroll-snap-stop: always;
}

/* Скрытие нативного скроллбара для горизонтальных лент при сохранении функционала */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Смарт-стики плашка */
.smart-sticky-header {
  transform: translateY(-100%);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
  opacity: 0;
  pointer-events: none;
}

.smart-sticky-header[data-visible="true"] {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}

@media (max-width: 47.99rem) {
  .smart-sticky-mobile {
    transform: translateY(100%);
    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
    opacity: 0;
    pointer-events: none;
  }
  .smart-sticky-mobile[data-visible="true"] {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
}
```

---

## 3. Компоненты

### 3.1 `src/components/Hero.astro`
Первый экран: липкий визуал упирается в `top: 0`, переключатель языка плавает поверх картинки в углу, наплывающий каменный лист `#FAF8F3` с крупным заголовком, кнопкой подписи с акцентом `[ 16,000 ]` и якорем к галерее.

```astro
---
interface Props {
  lang?: "he" | "en";
}

const { lang = "he" } = Astro.props;
const isRTL = lang === "he";

const t = {
  he: {
    title: "התחנה המרכזית החדשה",
    slogan: "האוטובוסים יוצאים. הבניין נשאר.",
    ask: "דרשו מעיריית תל אביב-יפו לא להרוס את התחנה המרכזית החדשה, אלא להפוך אותה למרכז תרבות וקהילה.",
    signBtn: "לחתום על העצומה",
    photosBtn: "צילומים ↖",
    langSwitch: "EN",
    langSwitchUrl: "/en/",
    langSwitchLabel: "English"
  },
  en: {
    title: "New Central Bus Station",
    slogan: "Buses out. Building stays.",
    ask: "Demand that the Tel Aviv-Yafo Municipality preserves the New Central Bus Station and transforms it into a vibrant public hub for culture and society.",
    signBtn: "Sign the Petition",
    photosBtn: "Photos ↗",
    langSwitch: "עב",
    langSwitchUrl: "/",
    langSwitchLabel: "עברית"
  }
}[lang];
---

<section id="hero" class="relative w-full" aria-labelledby="hero-title">
  <!-- Липкий визуал, упирающийся в самый верх окна (top: 0) -->
  <div class="sticky top-0 z-0 h-[65vh] md:h-[75vh] w-full overflow-hidden bg-stone-900">
    <picture>
      <source srcset="/photos/station-aerial.webp" type="image/webp" />
      <img
        src="/photos/station-aerial.jpg"
        alt={t.title}
        loading="eager"
        fetchpriority="high"
        class="h-full w-full object-cover object-[50%_52%] opacity-90 transition-transform duration-700 ease-out"
      />
    </picture>
    <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 pointer-events-none"></div>

    <!-- Floating переключатель языка прямо на фото в верхнем углу -->
    <div class={`absolute top-4 ${isRTL ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-10`}>
      <a
        href={t.langSwitchUrl}
        class="inline-flex items-center justify-center min-w-11 min-h-11 px-3 py-1.5 text-xs md:text-sm font-mono font-bold tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-all"
        aria-label={t.langSwitchLabel}
      >
        [{t.langSwitch}]
      </a>
    </div>
  </div>

  <!-- Наплывающий каменный лист (stone sheet) -->
  <div class="relative z-10 mx-auto -mt-16 md:-mt-36 max-w-5xl bg-[#FAF8F3] px-6 pt-8 pb-12 md:px-12 md:pt-12 border-t border-black/10 shadow-2xl">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4 text-xs font-mono tracking-widest text-[#66645E]">
      <span>32°03'22"N 34°46'46"E</span>
      <span>RAM KARMI • 1967–1993</span>
      <a href="#photos" class="underline underline-offset-4 hover:text-[#C83226] transition-colors">
        {t.photosBtn}
      </a>
    </div>

    <h1 id="hero-title" class="mt-6 text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[0.95] text-[#101010] text-balance">
      {t.slogan}
    </h1>

    <p class="mt-6 text-lg sm:text-xl md:text-2xl leading-relaxed text-[#101010]/90 max-w-3xl">
      {t.ask}
    </p>

    <!-- Главная кнопка действия с технической плашкой 16,000 -->
    <div class="mt-8 flex flex-wrap items-center gap-4">
      <a
        href="https://atzuma.co.il/sign/15BI0I-1"
        target="_self"
        data-sign-button="hero"
        class="group inline-flex items-center gap-3 bg-[#C83226] text-white px-8 py-4 text-lg md:text-xl font-bold tracking-wide transition-all duration-200 hover:bg-[#b02a20] active:scale-[0.99]"
      >
        <span>{t.signBtn}</span>
        <span class="inline-block px-2 py-0.5 text-sm font-mono bg-black/25 rounded-xs border border-white/20">
          [ 16,000 ]
        </span>
        <span class="transition-transform group-hover:-translate-x-1 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 font-mono">
          {isRTL ? '←' : '→'}
        </span>
      </a>

      <a
        href="#timeline"
        class="inline-flex items-center gap-2 border border-black/20 px-6 py-4 text-sm font-mono hover:bg-black/5 transition-colors"
      >
        <span>{isRTL ? 'לציר הזמן' : 'Timeline'}</span>
        <span class="text-xs text-[#66645E]">↓</span>
      </a>
    </div>
  </div>
</section>
```

---

### 3.2 `src/components/SmartStickyCta.astro`
Умная плашка: на десктопе сверху, на мобиле снизу. **Появляется только при обратном скролле вверх** (когда пользователь уже пролистал Hero и поднимается назад). Скрывается при скролле вниз и когда в зоне видимости есть встроенные кнопки.

```astro
---
interface Props {
  lang?: "he" | "en";
}

const { lang = "he" } = Astro.props;
const isRTL = lang === "he";
const label = isRTL ? "לחתום על העצומה" : "Sign the Petition";
const title = isRTL ? "התחנה המרכזית החדשה" : "New Central Bus Station";
---

<!-- Desktop Smart Sticky (Top) -->
<aside
  id="smart-sticky-desktop"
  class="smart-sticky-header fixed top-0 inset-x-0 z-40 hidden md:block bg-[#FAF8F3]/95 backdrop-blur-md border-b-2 border-[#101010]"
  aria-label="Quick sign"
>
  <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
    <div class="flex items-center gap-4">
      <span class="font-bold text-sm tracking-wide">{title}</span>
      <span class="text-xs font-mono text-[#66645E]">[ יעד: 16,000 ]</span>
    </div>

    <a
      href="https://atzuma.co.il/sign/15BI0I-1"
      target="_self"
      data-sign-button="sticky-desktop"
      class="inline-flex items-center gap-2 bg-[#C83226] text-white px-6 py-2 text-sm font-bold tracking-wider hover:bg-[#b02a20] transition-colors"
    >
      <span>{label}</span>
      <span class="font-mono">{isRTL ? '←' : '→'}</span>
    </a>
  </div>
</aside>

<!-- Mobile Smart Sticky (Bottom) -->
<aside
  id="smart-sticky-mobile"
  class="smart-sticky-mobile fixed bottom-0 inset-x-0 z-40 block md:hidden bg-[#FAF8F3] border-t-2 border-[#101010] p-3 shadow-2xl"
  aria-label="Quick sign mobile"
>
  <a
    href="https://atzuma.co.il/sign/15BI0I-1"
    target="_self"
    data-sign-button="sticky-mobile"
    class="flex w-full items-center justify-between bg-[#C83226] text-white px-6 py-3.5 text-base font-bold shadow-md active:bg-[#b02a20]"
  >
    <span>{label}</span>
    <span class="font-mono text-xs bg-black/25 px-2 py-0.5 rounded-xs border border-white/20">
      [ 16,000 ]
    </span>
  </a>
</aside>

<script>
  let lastScrollY = window.scrollY;
  let isScrollingUp = false;
  let inlineButtonsIntersecting = 0;

  const desktopBar = document.getElementById("smart-sticky-desktop");
  const mobileBar = document.getElementById("smart-sticky-mobile");
  const heroSection = document.getElementById("hero");

  // Отслеживаем пересечение с встроенными кнопками
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        inlineButtonsIntersecting++;
      } else {
        inlineButtonsIntersecting = Math.max(0, inlineButtonsIntersecting - 1);
      }
    });
    updateVisibility();
  }, { threshold: 0.1 });

  document.querySelectorAll('a[data-sign-button="hero"], a[data-sign-button="final"]').forEach((btn) => {
    observer.observe(btn);
  });

  function updateVisibility() {
    const currentScrollY = window.scrollY;
    const heroBottom = heroSection ? heroSection.offsetTop + heroSection.offsetHeight * 0.75 : 500;
    const pastHero = currentScrollY > heroBottom;

    // Показываем ТОЛЬКО если скроллим вверх, прошли Hero и нет видимых инлайн кнопок
    const shouldShow = pastHero && isScrollingUp && inlineButtonsIntersecting === 0;

    desktopBar?.setAttribute("data-visible", shouldShow ? "true" : "false");
    mobileBar?.setAttribute("data-visible", shouldShow ? "true" : "false");
  }

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    // Разница не менее 4px для фильтрации микродрожания на тачскринах
    if (Math.abs(currentScrollY - lastScrollY) > 4) {
      isScrollingUp = currentScrollY < lastScrollY;
      updateVisibility();
      lastScrollY = currentScrollY;
    }
  }, { passive: true });
</script>
```

---

### 3.3 `src/components/ArgumentsGrid.astro`
Блок 01/02/03 в швейцарской сетке и 5 требований гражданской петиции.

```astro
---
interface Props {
  lang?: "he" | "en";
}

const { lang = "he" } = Astro.props;
const isRTL = lang === "he";
---

<section id="arguments" class="mx-auto max-w-6xl px-6 py-20 md:py-32" aria-labelledby="arguments-title">
  <div class="border-b-2 border-[#101010] pb-6 mb-12 flex flex-wrap items-baseline justify-between gap-4">
    <h2 id="arguments-title" class="text-3xl md:text-5xl font-black tracking-tight">
      {isRTL ? 'העצומה בקצרה' : 'The Petition in Brief'}
    </h2>
    <span class="font-mono text-xs uppercase tracking-widest text-[#66645E]">
      [ 01 — 03 / FACTS ]
    </span>
  </div>

  <!-- Сетка 3 фактов 01/02/03 -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
    <article class="border-t-2 border-[#101010] pt-6 flex flex-col justify-between">
      <div>
        <span class="font-mono text-sm font-bold text-[#C83226]">01 / מורשת</span>
        <h3 class="mt-2 text-xl font-bold">מבנה עם שם בעולם</h3>
        <p class="mt-3 text-base text-[#101010]/80 leading-relaxed">
          המגה־מבנה הברוטליסטי שתכנן רם כרמי: שבע קומות, כ־230,000 מ"ר, אחת מתחנות האוטובוסים הגדולות בעולם. מוכר על ידי ארכיון AA בלונדון כאתר מופת.
        </p>
      </div>
      <div class="mt-6 pt-3 border-t border-black/10 font-mono text-xs text-[#66645E]">
        ARKHITEKTURA • RAM KARMI
      </div>
    </article>

    <article class="border-t-2 border-[#101010] pt-6 flex flex-col justify-between">
      <div>
        <span class="font-mono text-sm font-bold text-[#C83226]">02 / קהילה</span>
        <h3 class="mt-2 text-xl font-bold">התרבות כבר חיה כאן</h3>
        <p class="mt-3 text-base text-[#101010]/80 leading-relaxed">
          ספריית "יונג יידיש" עם מעל 50,000 ספרים, במת מיצג, תיאטראות, גלריות עצמאיות ובתי מלאכה. זהו לב פועם של דרום תל אביב שאי אפשר להחליף במגדלי יוקרה.
        </p>
      </div>
      <div class="mt-6 pt-3 border-t border-black/10 font-mono text-xs text-[#66645E]">
        YUNG YIDDISH • THEATRES
      </div>
    </article>

    <article class="border-t-2 border-[#101010] pt-6 flex flex-col justify-between">
      <div>
        <span class="font-mono text-sm font-bold text-[#C83226]">03 / ביטחון</span>
        <h3 class="mt-2 text-xl font-bold">מקלט ל־16,000 איש</h3>
        <p class="mt-3 text-base text-[#101010]/80 leading-relaxed">
          בבטן הבניין קיים מקלט ציבורי ענק המיועד ל־16,000 תושבים, באזור שבו למרבית הבתים אין ממ"ד. נפתח מחדש ושימש את תושבי השכונה בשעת חירום.
        </p>
      </div>
      <div class="mt-6 pt-3 border-t border-black/10 font-mono text-xs text-[#66645E]">
        SHELTER • [ 16,000 ]
      </div>
    </article>
  </div>

  <!-- 5 Демократических требований -->
  <div class="mt-20 border-t border-black/15 pt-12">
    <h3 class="text-2xl md:text-3xl font-black mb-8">
      {isRTL ? 'אנחנו דורשים מעיריית תל אביב-יפו:' : 'Our Demands:'}
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="p-6 bg-white/60 border border-black/10 flex gap-4">
        <span class="font-mono text-2xl font-bold text-[#C83226]">01</span>
        <div>
          <h4 class="font-bold text-lg">עיקרון שימור במסמך המדיניות</h4>
          <p class="mt-1 text-sm text-[#101010]/80">לקבוע במסמך שהסבת המבנה ושימוש מחדש הם חלופת הבסיס המועדפת על פני הריסה מלאה.</p>
        </div>
      </div>
      <div class="p-6 bg-white/60 border border-black/10 flex gap-4">
        <span class="font-mono text-2xl font-bold text-[#C83226]">02</span>
        <div>
          <h4 class="font-bold text-lg">בדיקה הנדסית וכלכלית בלתי תלויה</h4>
          <p class="mt-1 text-sm text-[#101010]/80">להכין תיק תיעוד מלא לבחינת פוטנציאל השימוש מחדש בבניין לפני כל החלטה הרסנית.</p>
        </div>
      </div>
      <div class="p-6 bg-white/60 border border-black/10 flex gap-4">
        <span class="font-mono text-2xl font-bold text-[#C83226]">03</span>
        <div>
          <h4 class="font-bold text-lg">דיון מקיף בוועדת השימור</h4>
          <p class="mt-1 text-sm text-[#101010]/80">לדון בהכללת המגה-מבנה ברשימת האתרים לשימור לפי התוספת הרביעית לחוק התכנון והבנייה.</p>
        </div>
      </div>
      <div class="p-6 bg-white/60 border border-black/10 flex gap-4">
        <span class="font-mono text-2xl font-bold text-[#C83226]">04</span>
        <div>
          <h4 class="font-bold text-lg">תחרות רעיונות אדריכלית פתוחה</h4>
          <p class="mt-1 text-sm text-[#101010]/80">להזמין מתכננים, יוצרים ומומחים מכל העולם להציע שימושים חלופיים למתחם כמרכז תרבות.</p>
        </div>
      </div>
      <div class="p-6 bg-white/60 border border-black/10 flex gap-4 md:col-span-2">
        <span class="font-mono text-2xl font-bold text-[#C83226]">05</span>
        <div>
          <h4 class="font-bold text-lg">שיתוף תושבי נווה שאנן ושפירא</h4>
          <p class="mt-1 text-sm text-[#101010]/80">להבטיח שהתושבים והקהילות שסבלו עשרות שנים מזיהום האוטובוסים יהיו הנהנים המרכזיים מהמרחבים החדשים.</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

---

### 3.4 `src/components/AmbientVideoSpacer.astro`
Монументальный видео-разделитель (ambient loop) с отступами 120–160px: без звука, автовоспроизведение, фактура бетона.

```astro
---
interface Props {
  videoSrc?: string;
  posterSrc?: string;
  caption?: string;
}

const {
  videoSrc = "/video/station-ambient-loop.mp4",
  posterSrc = "/photos/station-aerial.jpg",
  caption = "תחנה מרכזית חדשה • מבט על הרמפות והבטון החשוף"
} = Astro.props;
---

<section class="w-full my-28 md:my-40" aria-label="Visual interlude">
  <div class="mx-auto max-w-7xl px-4 md:px-8">
    <div class="relative w-full aspect-[21/9] md:aspect-[32/10] overflow-hidden bg-black border border-black/20">
      <video
        autoplay
        loop
        muted
        playsinline
        poster={posterSrc}
        class="h-full w-full object-cover opacity-80 filter grayscale contrast-125 transition-opacity duration-1000"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      <!-- Тонкая техническая подпись на видео -->
      <div class="absolute bottom-3 start-4 z-10 font-mono text-[11px] tracking-wider text-white/70 bg-black/50 px-2 py-0.5 backdrop-blur-xs">
        {caption}
      </div>
    </div>
  </div>
</section>
```

---

### 3.5 `src/components/TypographicTimeline.astro`
Чисто типографический двунаправленный таймлайн. **Никаких картинок внутри карточек**. При загрузке автоматически открывается на **16 декабря 2026** (выделено кирпичным бордером `#C83226`). В RTL можно скроллить влево в будущее и вправо в прошлое.

```astro
---
interface Props {
  lang?: "he" | "en";
}

const { lang = "he" } = Astro.props;
const isRTL = lang === "he";

// Хронология: от прошлого к будущему
const events = [
  { year: "1965", title: "תוכנית ראשונה", text: "רם כרמי משרטט חזון למגה-מבנה הכולל מגורים, מסחר ותרבות." },
  { year: "1967", title: "הנחת אבן פינה", text: "תחילת הבנייה. ב-1976 החברה היזמית פושטת רגל ומשאירה שלד ענק." },
  { year: "1987", title: "חידוש הפרויקט", text: "יזמים חדשים נכנסים לתמונה, כרמי מוביל את התכנון המחודש." },
  { year: "1993", title: "פתיחת המגה-תחנה", text: "פתיחה רשמית באוגוסט: 230 אלף מ"ר, מהגדולות בעולם." },
  { year: "2019", title: "מוקד תרבות חי", text: "שלושה תיאטראות, ספריית יונג יידיש וסדנאות אמנים פעילים בקומה 4-5." },
  { year: "2025", title: "פתיחת המקלט", text: "פתיחה מחדש של מקלט הענק ל-16,000 איש בזמן חירום ביטחוני." },
  {
    year: "16 בדצמבר 2026",
    title: "מפגש שיתוף ציבור",
    text: "עיריית תל אביב-יפו מקיימת מפגש ציבורי מקוון על מסמך המדיניות.",
    active: true // Центральная стартовая точка!
  },
  {
    year: "סוף דצמבר 2026",
    title: "הכרעה בוועדה",
    text: "הבאת מסמך המדיניות לאישור הוועדה המקומית לתכנון ובנייה.",
    future: true
  },
  {
    year: "2027",
    title: "הריסת הרמפות",
    text: "הוצאת האוטובוסים והריסת רמפות לוינסקי — ללא צורך בהריסת הבניין עצמו.",
    future: true
  }
];
---

<section id="timeline" class="mx-auto max-w-6xl px-6 py-20 md:py-32" aria-labelledby="timeline-title">
  <div class="border-b-2 border-[#101010] pb-6 mb-8 flex flex-wrap items-baseline justify-between gap-4">
    <div>
      <h2 id="timeline-title" class="text-3xl md:text-5xl font-black tracking-tight">
        {isRTL ? 'ציר זמן אדריכלי' : 'Architectural Timeline'}
      </h2>
      <p class="mt-2 text-sm text-[#66645E] font-mono">
        {isRTL ? 'גללו ימינה להיסטוריה, שמאלה לעתיד המאבק' : 'Scroll left for history, right for upcoming dates'}
      </p>
    </div>
    <div class="flex items-center gap-2 font-mono text-xs">
      <button id="tl-prev" class="p-2 border border-black/20 hover:bg-black hover:text-white transition-colors" aria-label="Previous">
        {isRTL ? '→' : '←'}
      </button>
      <button id="tl-next" class="p-2 border border-black/20 hover:bg-black hover:text-white transition-colors" aria-label="Next">
        {isRTL ? '←' : '→'}
      </button>
    </div>
  </div>

  <!-- Двунаправленный горизонтальный трек -->
  <div
    id="timeline-track"
    class="snap-x-mandatory no-scrollbar flex gap-6 overflow-x-auto py-6 px-2"
    style="scroll-behavior: smooth;"
  >
    {events.map((ev) => (
      <article
        data-timeline-card
        data-active={ev.active ? "true" : undefined}
        class={`snap-card shrink-0 w-[280px] sm:w-[320px] p-6 flex flex-col justify-between transition-all duration-300 ${
          ev.active
            ? 'bg-white border-2 border-[#C83226] shadow-xl ring-4 ring-[#C83226]/10'
            : ev.future
            ? 'bg-stone-100/70 border border-dashed border-black/30'
            : 'bg-white/70 border border-black/15 hover:border-black/50'
        }`}
      >
        <div>
          <div class="flex items-center justify-between font-mono text-xs mb-3">
            <span class={ev.active ? 'text-[#C83226] font-bold' : 'text-[#66645E]'}>
              {ev.active ? '• עכשיו במוקד' : ev.future ? '• צעד קרוב' : '• היסטוריה'}
            </span>
          </div>

          <h3 class={`text-2xl font-black tracking-tight ${ev.active ? 'text-[#C83226]' : 'text-[#101010]'}`}>
            {ev.year}
          </h3>

          <h4 class="mt-2 text-base font-bold text-[#101010]">
            {ev.title}
          </h4>

          <p class="mt-3 text-sm text-[#101010]/80 leading-relaxed font-sans">
            {ev.text}
          </p>
        </div>

        <div class="mt-6 pt-3 border-t border-black/10 font-mono text-[11px] text-[#66645E]">
          {ev.active ? 'חתימה לפני התאריך הזה' : 'תחנה מרכזית חדשה'}
        </div>
      </article>
    ))}
  </div>
</section>

<script>
  // Прокрутка к активной карточке (16 декабря 2026) при загрузке
  const track = document.getElementById("timeline-track");
  const activeCard = track?.querySelector('[data-active="true"]');
  const prevBtn = document.getElementById("tl-prev");
  const nextBtn = document.getElementById("tl-next");

  if (track && activeCard) {
    setTimeout(() => {
      activeCard.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }, 100);
  }

  prevBtn?.addEventListener("click", () => {
    track?.scrollBy({ left: -320, behavior: "smooth" });
  });

  nextBtn?.addEventListener("click", () => {
    track?.scrollBy({ left: 320, behavior: "smooth" });
  });
</script>
```

---

### 3.6 `src/components/ShuffleGallery.astro`
Горизонтальная случайная фотоплёнка (рандомизация Fisher-Yates на клиенте) с полноэкранным лайтбоксом без перезагрузки страницы.

```astro
---
interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  year: string;
  caption: string;
  author: string;
  aspect: "portrait" | "wide" | "square";
}

// Пример фотомассива (можно расширить до 84 снимков)
const photos: PhotoItem[] = [
  { id: "p1", src: "/photos/gallery-01.jpg", alt: "אטריום בטון", year: "2024", caption: "קומת אמנים ומרפסות בטון", author: "CC BY 4.0", aspect: "wide" },
  { id: "p2", src: "/photos/gallery-02.jpg", alt: "ספריית יונג יידיש", year: "2023", caption: "ספריית יונג יידיש בקומה 5", author: "CC BY-SA", aspect: "square" },
  { id: "p3", src: "/photos/gallery-03.jpg", alt: "רמפות אוטובוסים 1993", year: "1993", caption: "פתיחת הרמפות המערביות", author: "ארכיון", aspect: "portrait" },
  { id: "p4", src: "/photos/gallery-04.jpg", alt: "שלד הבטון 1978", year: "1978", caption: "השלד הנטוש ברחוב לוינסקי", author: "ארכיון עירייה", aspect: "wide" },
  { id: "p5", src: "/photos/gallery-05.jpg", alt: "מקלט תת-קרקעי", year: "2025", caption: "קומפלקס המקלט ל-16,000 איש", author: "עיתונות", aspect: "square" }
];
---

<section id="photos" class="py-20 md:py-32 overflow-hidden" aria-labelledby="gallery-title">
  <div class="mx-auto max-w-6xl px-6 mb-8 flex flex-wrap items-baseline justify-between gap-4">
    <div>
      <h2 id="gallery-title" class="text-3xl md:text-5xl font-black tracking-tight">
        צילומים מהתחנה
      </h2>
      <p class="mt-1 text-sm text-[#66645E] font-mono">
        סדר התמונות מתערבב בכל טעינה • לחצו להגדלה
      </p>
    </div>
    <div class="font-mono text-xs text-[#66645E]">
      [ 84 ARCHIVE FRAMES ]
    </div>
  </div>

  <!-- Горизонтальная фотолента со скролл-снэпом -->
  <div
    id="gallery-track"
    class="snap-x-mandatory no-scrollbar flex items-center gap-4 overflow-x-auto px-6 py-4 opacity-0 transition-opacity duration-300"
  >
    {photos.map((photo, idx) => (
      <button
        type="button"
        data-gallery-item
        data-src={photo.src}
        data-caption={photo.caption}
        data-year={photo.year}
        data-author={photo.author}
        data-index={idx}
        class="snap-card group relative shrink-0 overflow-hidden bg-black/5 border border-black/15 text-start cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#C83226]"
        style={`height: 380px; width: ${photo.aspect === 'wide' ? '540px' : photo.aspect === 'portrait' ? '280px' : '380px'};`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-110 group-hover:grayscale-0"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
          <span class="font-mono text-xs text-[#C83226] font-bold">{photo.year}</span>
          <p class="text-sm font-bold">{photo.caption}</p>
        </div>
      </button>
    ))}
  </div>

  <!-- Полноэкранный Lightbox Modal -->
  <dialog
    id="lightbox-modal"
    class="fixed inset-0 z-50 m-0 h-full w-full max-h-none max-w-none bg-black/92 p-4 md:p-8 backdrop-blur-md backdrop:bg-transparent"
    aria-label="Photo viewer"
  >
    <div class="flex h-full w-full flex-col justify-between">
      <!-- Header -->
      <div class="flex items-center justify-between text-white pb-4 border-b border-white/20">
        <span id="lb-counter" class="font-mono text-xs tracking-widest text-[#C83226]">
          [ 01 / 84 ]
        </span>
        <button
          id="lb-close"
          class="font-mono text-sm uppercase px-4 py-1.5 border border-white/30 hover:bg-white hover:text-black transition-colors"
        >
          ✕ סגירה
        </button>
      </div>

      <!-- Main Image -->
      <div class="flex flex-1 items-center justify-center py-4">
        <img
          id="lb-img"
          src=""
          alt=""
          class="max-h-[75vh] max-w-full object-contain shadow-2xl transition-opacity duration-200"
        />
      </div>

      <!-- Footer -->
      <div class="flex flex-wrap items-center justify-between gap-4 text-white pt-4 border-t border-white/20">
        <div>
          <p id="lb-caption" class="text-base font-bold"></p>
          <span id="lb-meta" class="font-mono text-xs text-stone-400"></span>
        </div>
        <div class="flex gap-2 font-mono text-xs">
          <button id="lb-prev" class="px-4 py-2 border border-white/30 hover:bg-white hover:text-black">
            → קודם
          </button>
          <button id="lb-next" class="px-4 py-2 border border-white/30 hover:bg-white hover:text-black">
            הבא ←
          </button>
        </div>
      </div>
    </div>
  </dialog>
</section>

<script>
  // Клиентский Fisher-Yates shuffle для галереи
  const track = document.getElementById("gallery-track");
  if (track) {
    const items = Array.from(track.children);
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      track.appendChild(items[j]);
    }
    track.classList.remove("opacity-0");
  }

  // Лайтбокс
  const modal = document.getElementById("lightbox-modal") as HTMLDialogElement | null;
  const lbImg = document.getElementById("lb-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lb-caption");
  const lbMeta = document.getElementById("lb-meta");
  const lbCounter = document.getElementById("lb-counter");
  const closeBtn = document.getElementById("lb-close");
  const prevBtn = document.getElementById("lb-prev");
  const nextBtn = document.getElementById("lb-next");

  let currentItems: HTMLElement[] = [];
  let currentIndex = 0;

  function updateLightbox(index: number) {
    if (!currentItems[index] || !lbImg) return;
    currentIndex = index;
    const item = currentItems[index];
    lbImg.src = item.dataset.src || "";
    if (lbCaption) lbCaption.textContent = item.dataset.caption || "";
    if (lbMeta) lbMeta.textContent = `${item.dataset.year || ""} • ${item.dataset.author || ""}`;
    if (lbCounter) lbCounter.textContent = `[ ${currentIndex + 1} / ${currentItems.length} ]`;
  }

  document.querySelectorAll("[data-gallery-item]").forEach((el) => {
    el.addEventListener("click", () => {
      currentItems = Array.from(document.querySelectorAll("[data-gallery-item]")) as HTMLElement[];
      const idx = currentItems.indexOf(el as HTMLElement);
      updateLightbox(idx);
      modal?.showModal();
    });
  });

  closeBtn?.addEventListener("click", () => modal?.close());
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  prevBtn?.addEventListener("click", () => {
    const nextIdx = (currentIndex - 1 + currentItems.length) % currentItems.length;
    updateLightbox(nextIdx);
  });

  nextBtn?.addEventListener("click", () => {
    const nextIdx = (currentIndex + 1) % currentItems.length;
    updateLightbox(nextIdx);
  });
</script>
```

---

### 3.7 `src/components/YouTubeCarousel.astro`
Горизонтальная карусель YouTube-роликов с автозапуском без звука на активной карточке.

```astro
---
interface VideoCard {
  id: string;
  youtubeId: string;
  title: string;
  duration: string;
  author: string;
}

const videos: VideoCard[] = [
  { id: "v1", youtubeId: "dQw4w9WgXcQ", title: "תחנה מרכזית חדשה: מבט לעתיד הבטון", duration: "12:40", author: "כאן 11" },
  { id: "v2", youtubeId: "3JZ_D3ELwOQ", title: "האמנים של קומה 4", duration: "08:15", author: "דוקו תל אביב" },
  { id: "v3", youtubeId: "2Vv-BfVoq4g", title: "הארכיטקטורה של רם כרמי", duration: "19:02", author: "ארכיון AA" }
];
---

<section id="videos" class="mx-auto max-w-6xl px-6 py-20 md:py-32" aria-labelledby="videos-title">
  <div class="border-b-2 border-[#101010] pb-6 mb-8 flex justify-between items-baseline">
    <h2 id="videos-title" class="text-3xl md:text-5xl font-black tracking-tight">
      תיעוד וקולות (וידאו)
    </h2>
    <span class="font-mono text-xs text-[#66645E]">
      [ YOUTUBE PLAYLIST ]
    </span>
  </div>

  <div class="snap-x-mandatory no-scrollbar flex gap-6 overflow-x-auto py-4">
    {videos.map((vid, idx) => (
      <div class="snap-card shrink-0 w-[320px] sm:w-[480px] bg-white border border-black/15 p-4 flex flex-col justify-between">
        <div class="relative aspect-video w-full overflow-hidden bg-black mb-4">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?enablejsapi=1&mute=1&playsinline=1`}
            title={vid.title}
            class="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
        <div>
          <span class="font-mono text-xs text-[#C83226] font-bold">{vid.author} • {vid.duration}</span>
          <h3 class="mt-1 text-base font-bold">{vid.title}</h3>
        </div>
      </div>
    ))}
  </div>
</section>
```

---

### 3.8 `src/components/FinalSign.astro` & `src/components/Footer.astro`
Финальный блок подписи и колофон с источниками.

```astro
<!-- src/components/FinalSign.astro -->
<section id="final-sign" class="border-t-2 border-[#101010] bg-[#101010] text-[#FAF8F3] px-6 py-24 md:py-36 text-center">
  <div class="mx-auto max-w-4xl">
    <span class="font-mono text-xs uppercase tracking-widest text-[#C83226]">
      [ 16 בדצמבר 2026 • שלב קריטי ]
    </span>

    <h2 class="mt-4 text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[0.95] text-balance">
      מוציאים את האוטובוסים. משאירים את הבניין.
    </h2>

    <p class="mt-6 text-lg sm:text-2xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
      אל תיתנו למגה-מבנה של תל אביב להפוך לעוד הר הריסות. חתמו עכשיו והעבירו את הקריאה הלאה.
    </p>

    <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="https://atzuma.co.il/sign/15BI0I-1"
        target="_self"
        data-sign-button="final"
        class="inline-flex items-center gap-3 bg-[#C83226] text-white px-10 py-5 text-xl font-bold tracking-wide hover:bg-[#b02a20] transition-colors"
      >
        <span>לחתום על העצומה</span>
        <span class="font-mono text-sm bg-black/30 px-2 py-0.5 rounded-xs border border-white/20">
          [ 16,000 ]
        </span>
      </a>
    </div>

    <p class="mt-6 font-mono text-xs text-stone-400">
      החתימה אורכת דקה באתר עצומה: שם ואימייל בלבד.
    </p>
  </div>
</section>
```

---

## 4. Главная страница: `src/pages/index.astro`

```astro
---
import Layout from "../layouts/Layout.astro";
import Hero from "../components/Hero.astro";
import SmartStickyCta from "../components/SmartStickyCta.astro";
import ArgumentsGrid from "../components/ArgumentsGrid.astro";
import AmbientVideoSpacer from "../components/AmbientVideoSpacer.astro";
import TypographicTimeline from "../components/TypographicTimeline.astro";
import ShuffleGallery from "../components/ShuffleGallery.astro";
import YouTubeCarousel from "../components/YouTubeCarousel.astro";
import FinalSign from "../components/FinalSign.astro";
import Footer from "../components/Footer.astro";
---

<Layout title="התחנה התרבותית החדשה" lang="he">
  <SmartStickyCta lang="he" />
  <main>
    <Hero lang="he" />
    <ArgumentsGrid lang="he" />
    <AmbientVideoSpacer />
    <TypographicTimeline lang="he" />
    <ShuffleGallery />
    <YouTubeCarousel />
    <FinalSign />
  </main>
  <Footer />
</Layout>
```

---

## 5. Инструкция по внедрению в репозиторий

1. Скопируйте файлы компонентов в папку `src/components/`.
2. Замените стили в `src/styles/global.css` новыми правилами для умного стики-бара и scroll-snap.
3. Обновите `src/pages/index.astro` и `src/pages/en/index.astro` подключением новых модулей.
4. Поместите фоновое видео в `public/video/station-ambient-loop.mp4`.
5. Запустите локальный сервер:
   ```bash
   npm run dev
   ```
6. Сделайте коммит и отправьте в ветку `main` — GitHub Actions автоматически опубликует сайт на GitHub Pages.
