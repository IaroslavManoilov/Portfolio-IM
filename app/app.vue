<template>
  <div>
    <div class="background-grid"></div>
    <div class="light light-left"></div>
    <div class="light light-right"></div>
    <div ref="cursorGlow" class="cursor-light"></div>

    <header class="site-header" :class="{ 'site-header-scrolled': isScrolled }">
      <button class="brand" type="button" @click="scrollToSection('top')">
        <span class="brand-dot"></span>
        <span>Iaroslav Manoilov</span>
      </button>

      <nav class="main-nav">
        <button type="button" @click="scrollToSection('projects')">
          {{ text.navProjects }}
        </button>

        <button type="button" @click="scrollToSection('services')">
          {{ text.navServices }}
        </button>

        <button type="button" @click="scrollToSection('about')">
          {{ text.navAbout }}
        </button>

        <button type="button" @click="scrollToSection('contact')">
          {{ text.navContact }}
        </button>
      </nav>

      <div class="language-switch">
        <button
          v-for="language in languages"
          :key="language"
          type="button"
          :class="{ active: currentLanguage === language }"
          @click="setLanguage(language)"
        >
          {{ language.toUpperCase() }}
        </button>
      </div>
    </header>

    <main id="top" class="page">
      <section class="intro-section">
        <div class="availability">
          <span></span>
          <p>{{ text.available }}</p>
        </div>

        <h1 v-html="text.mainTitle"></h1>

        <div class="intro-copy">
          <p>{{ text.introTextOne }}</p>
          <p>{{ text.introTextTwo }}</p>
        </div>

        <div class="main-actions">
          <div class="phone-wrapper" :class="{ open: openedPhoneId === 'intro' }">
            <button
              class="btn btn-primary"
              type="button"
              @click.stop="togglePhone('intro')"
            >
              {{ text.contactBtn }}
            </button>

            <div class="phone-panel">
              <span>{{ text.phoneLabel }}</span>
              <a href="tel:+37368514544">068 514 544</a>
            </div>
          </div>

          <button class="btn" type="button" @click="scrollToSection('projects')">
            {{ text.projectsBtn }}
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <strong>4</strong>
            <span>{{ text.statProjects }}</span>
          </div>

          <div class="stat-card">
            <strong>3</strong>
            <span>{{ text.statServices }}</span>
          </div>

          <div class="stat-card">
            <strong>3</strong>
            <span>{{ text.statLanguages }}</span>
          </div>
        </div>
      </section>

      <section id="projects" class="content-section">
        <div class="section-heading">
          <span class="small-label">{{ text.projectsLabel }}</span>
          <h2>{{ text.projectsTitle }}</h2>
          <p>{{ text.projectsDescription }}</p>
        </div>

        <div class="projects-grid">
          <a
            class="project-card"
            href="https://osf-store.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            @mousemove="tiltCard"
            @mouseleave="resetCardTilt"
          >
            <div class="project-media">
              <img src="/images/osf.png" alt="OSF Store website preview" />
            </div>

            <div class="project-content">
              <span class="project-tag">{{ text.projectTypeOne }}</span>
              <h3>OSF Store</h3>
              <p>{{ text.projectOneText }}</p>
              <strong>{{ text.openProject }}</strong>
            </div>
          </a>

          <a
            class="project-card"
            href="https://for-love-coffee-im-rf6f.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            @mousemove="tiltCard"
            @mouseleave="resetCardTilt"
          >
            <div class="project-media">
              <img src="/images/coffee.png" alt="For-Love Coffee website preview" />
            </div>

            <div class="project-content">
              <span class="project-tag">{{ text.projectTypeTwo }}</span>
              <h3>For-Love Coffee</h3>
              <p>{{ text.projectTwoText }}</p>
              <strong>{{ text.openProject }}</strong>
            </div>
          </a>

          <article
            v-for="project in videoProjects"
            :key="project.id"
            class="project-card video-project-card"
            @mousemove="tiltCard"
            @mouseleave="resetCardTilt"
          >
            <button
              class="video-project-button"
              type="button"
              @click="openVideo(project.src)"
            >
              <div class="project-media video-media">
                <video
                  class="preview-video"
                  :src="project.src"
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  @mouseenter="playPreview"
                  @mouseleave="stopPreview"
                ></video>

                <span class="play-button">▶</span>
              </div>

              <div class="project-content">
                <span class="project-tag">{{ project.tag }}</span>
                <h3>{{ project.title }}</h3>
                <p>{{ project.description }}</p>
                <strong>{{ text.watchVideo }}</strong>
              </div>
            </button>
          </article>
        </div>
      </section>

      <section id="services" class="content-section two-column-section">
        <div>
          <div class="section-heading compact">
            <span class="small-label">{{ text.servicesLabel }}</span>
            <h2>{{ text.servicesTitle }}</h2>
          </div>

          <div class="info-list">
            <article class="info-card">
              <span class="info-icon">✦</span>
              <div>
                <h3>{{ text.serviceOneTitle }}</h3>
                <p>{{ text.serviceOneText }}</p>
              </div>
            </article>

            <article class="info-card">
              <span class="info-icon">◆</span>
              <div>
                <h3>{{ text.serviceTwoTitle }}</h3>
                <p>{{ text.serviceTwoText }}</p>
              </div>
            </article>

            <article class="info-card">
              <span class="info-icon">●</span>
              <div>
                <h3>{{ text.serviceThreeTitle }}</h3>
                <p>{{ text.serviceThreeText }}</p>
              </div>
            </article>
          </div>
        </div>

        <div>
          <div class="section-heading compact">
            <span class="small-label">{{ text.skillsLabel }}</span>
            <h2>{{ text.skillsTitle }}</h2>
          </div>

          <div class="info-list">
            <article class="info-card">
              <span class="info-icon">◎</span>
              <div>
                <h3>Frontend</h3>
                <p>HTML, CSS, JavaScript, Vue, Nuxt, WordPress.</p>
              </div>
            </article>

            <article class="info-card">
              <span class="info-icon">◈</span>
              <div>
                <h3>UI / UX / Layout</h3>
                <p>{{ text.skillTwoText }}</p>
              </div>
            </article>

            <article class="info-card">
              <span class="info-icon">✣</span>
              <div>
                <h3>{{ text.skillThreeTitle }}</h3>
                <p>{{ text.skillThreeText }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading">
          <span class="small-label">FAQ</span>
          <h2>{{ text.faqTitle }}</h2>
        </div>

        <div class="faq-grid">
          <details
            v-for="item in faqItems"
            :key="item.question"
            @toggle="closeOtherFaqs"
          >
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </section>

      <section id="about" class="content-section">
        <div class="section-heading">
          <span class="small-label">{{ text.aboutLabel }}</span>
          <h2>{{ text.aboutTitle }}</h2>
        </div>

        <div class="about-card">
          <div class="about-photo">
            <img src="/images/me.png" alt="Iaroslav Manoilov portrait" />
          </div>

          <div class="about-content">
            <h2>{{ text.aboutName }}</h2>

            <p>{{ text.aboutTextOne }}</p>
            <p>{{ text.aboutTextTwo }}</p>

            <div class="skill-chips">
              <span>Frontend</span>
              <span>Nuxt</span>
              <span>Responsive Design</span>
              <span>DaVinci Resolve</span>
            </div>

            <div
              class="phone-wrapper about-phone"
              :class="{ open: openedPhoneId === 'about' }"
            >
              <button
                class="btn btn-primary"
                type="button"
                @click.stop="togglePhone('about')"
              >
                {{ text.contactBtn }}
              </button>

              <div class="phone-panel">
                <span>{{ text.phoneLabel }}</span>
                <a href="tel:+37368514544">068 514 544</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section">
        <div>
          <span class="small-label">{{ text.contactLabel }}</span>
          <h2 v-html="text.contactTitle"></h2>
          <p>{{ text.contactText }}</p>
        </div>

        <a
          class="email-card"
          href="mailto:iaroslav2003manoilov@gmail.com?subject=Portfolio%20project%20request"
        >
          <span>iaroslav2003manoilov@gmail.com</span>
          <strong>→</strong>
        </a>
      </section>
    </main>

    <div class="video-modal" :class="{ active: isVideoOpen }">
      <button class="video-modal-bg" type="button" @click="closeVideo"></button>

      <div class="video-modal-box">
        <button class="video-close" type="button" @click="closeVideo">×</button>

        <video
          v-if="isVideoOpen"
          :key="videoKey"
          ref="mainVideo"
          class="modal-video"
          :src="activeVideoSrc"
          controls
          autoplay
          playsinline
          preload="auto"
        ></video>
      </div>
    </div>

    <button
      class="scroll-top"
      :class="{ visible: isScrolled }"
      type="button"
      @click="scrollToSection('top')"
    >
      ↑
    </button>

    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }"></div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";

const languages = ["en", "ru", "ro"];

const currentLanguage = ref("en");
const openedPhoneId = ref(null);
const isVideoOpen = ref(false);
const isScrolled = ref(false);
const scrollProgress = ref(0);
const videoKey = ref(0);
const activeVideoSrc = ref("");

const cursorGlow = ref(null);
const mainVideo = ref(null);

const translations = {
  en: {
    navProjects: "Projects",
    navServices: "Services",
    navAbout: "About",
    navContact: "Contact",

    available: "Available for web and content projects",
    mainTitle: "Junior Frontend Developer<br>& Content Creator.",
    introTextOne:
      "I create modern websites, clean interfaces, short videos and visual content for brands.",
    introTextTwo:
      "I combine frontend development, UI structure and video editing to build clear, useful and visually strong digital projects.",

    contactBtn: "Contact Me →",
    projectsBtn: "View Projects →",
    phoneLabel: "Phone:",

    statProjects: "projects",
    statServices: "services",
    statLanguages: "languages",

    projectsLabel: "Portfolio",
    projectsTitle: "Selected Projects:",
    projectsDescription:
      "A mixed portfolio of website projects and video edits focused on structure, presentation, usability and visual quality.",

    projectTypeOne: "E-commerce Website",
    projectTypeTwo: "Café Website",
    projectTypeThree: "Sports Promo",
    projectTypeFour: "Logo Animation",

    projectOneText:
      "Modern clothing e-commerce concept with product cards, catalog flow, cart experience and responsive layout.",
    projectTwoText:
      "Warm café website concept with menu, product cards and cozy brand atmosphere.",
    projectThreeTitle: "Boxing Promo Video",
    projectThreeText:
      "Dynamic sports video edited for rhythm, clean transitions and social media presentation.",
    projectFourTitle: "Logo Motion Video",
    projectFourText:
      "Short logo animation created for a clean brand intro, opener and visual presentation.",

    openProject: "Open project →",
    watchVideo: "Watch video →",

    servicesLabel: "What I do",
    servicesTitle: "Services:",
    serviceOneTitle: "E-commerce Website",
    serviceOneText:
      "Product pages, catalog structure, cart logic and responsive layout.",
    serviceTwoTitle: "Landing Page",
    serviceTwoText:
      "Clean presentation websites for brands, cafés, services and small businesses.",
    serviceThreeTitle: "Video Editing",
    serviceThreeText:
      "Short promo videos, reels, logo animations and social media edits in DaVinci Resolve.",

    skillsLabel: "Tools",
    skillsTitle: "Skills:",
    skillTwoText:
      "Responsive structure, clean spacing and clear visual hierarchy.",
    skillThreeTitle: "Content",
    skillThreeText:
      "DaVinci Resolve, short videos, logo motion and social media visual presentation.",

    faqTitle: "Questions and Answers:",
    faqOneQuestion: "What projects do you create?",
    faqOneAnswer:
      "I create websites, landing pages, e-commerce interfaces, short videos and visual content for social media.",
    faqTwoQuestion: "What technologies do you use?",
    faqTwoAnswer:
      "I work with HTML, CSS, JavaScript, Vue, Nuxt, WordPress, GitHub and DaVinci Resolve.",
    faqThreeQuestion: "Do you also edit videos?",
    faqThreeAnswer:
      "Yes. I edit promo videos, reels, logo animations and short social media content.",
    faqFourQuestion: "How can I contact you?",
    faqFourAnswer:
      "You can use the Contact Me button to see my phone number or send me an email from the contact block.",

    aboutLabel: "Short intro",
    aboutTitle: "About:",
    aboutName: "I’m Iaroslav Manoilov",
    aboutTextOne:
      "I’m a junior frontend developer and content creator from Moldova. I create clean, modern and responsive digital projects with attention to structure, usability and visual presentation.",
    aboutTextTwo:
      "My focus is on websites, e-commerce pages, landing pages, short videos and brand content. I like building projects that are simple to understand, pleasant to use and visually strong.",

    contactLabel: "Contact",
    contactTitle: "Have a project in mind?<br>Let’s build it clearly.",
    contactText:
      "Send me a message and we can discuss your website, landing page, e-commerce idea or video project."
  },

  ru: {
    navProjects: "Проекты",
    navServices: "Услуги",
    navAbout: "Обо мне",
    navContact: "Контакт",

    available: "Открыт для web и content проектов",
    mainTitle: "Junior Frontend Developer<br>& Content Creator.",
    introTextOne:
      "Я создаю современные сайты, чистые интерфейсы, короткие видео и визуальный контент для брендов.",
    introTextTwo:
      "Я объединяю frontend-разработку, структуру интерфейса и видеомонтаж, чтобы делать понятные и визуально сильные digital-проекты.",

    contactBtn: "Связаться →",
    projectsBtn: "Смотреть проекты →",
    phoneLabel: "Телефон:",

    statProjects: "проекта",
    statServices: "услуги",
    statLanguages: "языка",

    projectsLabel: "Портфолио",
    projectsTitle: "Избранные проекты:",
    projectsDescription:
      "Смешанное портфолио из сайтов и видео с фокусом на структуру, подачу, удобство и визуальное качество.",

    projectTypeOne: "Интернет-магазин",
    projectTypeTwo: "Сайт кофейни",
    projectTypeThree: "Sports Promo",
    projectTypeFour: "Анимация логотипа",

    projectOneText:
      "Современный e-commerce концепт с карточками товаров, каталогом, корзиной и адаптивной структурой.",
    projectTwoText:
      "Тёплый сайт-концепт для кофейни с меню, карточками продуктов и уютной атмосферой бренда.",
    projectThreeTitle: "Boxing Promo Video",
    projectThreeText:
      "Динамичное спортивное видео с акцентом на ритм, чистые переходы и подачу для социальных сетей.",
    projectFourTitle: "Logo Motion Video",
    projectFourText:
      "Короткая анимация логотипа для брендового intro, открытия видео и визуальной подачи.",

    openProject: "Открыть проект →",
    watchVideo: "Смотреть видео →",

    servicesLabel: "Что я делаю",
    servicesTitle: "Услуги:",
    serviceOneTitle: "E-commerce сайт",
    serviceOneText:
      "Страницы товаров, структура каталога, корзина и адаптивная верстка.",
    serviceTwoTitle: "Landing Page",
    serviceTwoText:
      "Чистые презентационные сайты для брендов, кофеен, услуг и малого бизнеса.",
    serviceThreeTitle: "Видеомонтаж",
    serviceThreeText:
      "Короткие промо-видео, reels, анимации логотипов и контент для соцсетей в DaVinci Resolve.",

    skillsLabel: "Инструменты",
    skillsTitle: "Навыки:",
    skillTwoText:
      "Адаптивная структура, аккуратные отступы и понятная визуальная иерархия.",
    skillThreeTitle: "Контент",
    skillThreeText:
      "DaVinci Resolve, короткие видео, logo motion и визуальная подача для соцсетей.",

    faqTitle: "Вопросы и ответы:",
    faqOneQuestion: "Какие проекты ты создаёшь?",
    faqOneAnswer:
      "Я создаю сайты, landing page, e-commerce интерфейсы, короткие видео и визуальный контент для соцсетей.",
    faqTwoQuestion: "Какие технологии ты используешь?",
    faqTwoAnswer:
      "Я работаю с HTML, CSS, JavaScript, Vue, Nuxt, WordPress, GitHub и DaVinci Resolve.",
    faqThreeQuestion: "Ты также монтируешь видео?",
    faqThreeAnswer:
      "Да. Я монтирую промо-видео, reels, анимации логотипов и короткий контент для социальных сетей.",
    faqFourQuestion: "Как со мной связаться?",
    faqFourAnswer:
      "Можно нажать Contact Me, чтобы увидеть номер телефона, или отправить email из контактного блока.",

    aboutLabel: "Коротко",
    aboutTitle: "Обо мне:",
    aboutName: "Я Iaroslav Manoilov",
    aboutTextOne:
      "Я junior frontend developer и content creator из Молдовы. Создаю чистые, современные и адаптивные digital-проекты с вниманием к структуре, удобству и визуальной подаче.",
    aboutTextTwo:
      "Мой фокус — сайты, e-commerce страницы, landing page, короткие видео и бренд-контент. Мне нравится делать проекты понятными, удобными и визуально сильными.",

    contactLabel: "Контакт",
    contactTitle: "Есть идея для проекта?<br>Давайте сделаем её понятной.",
    contactText:
      "Напишите мне, и мы сможем обсудить сайт, landing page, e-commerce идею или видео-проект."
  },

  ro: {
    navProjects: "Proiecte",
    navServices: "Servicii",
    navAbout: "Despre mine",
    navContact: "Contact",

    available: "Disponibil pentru proiecte web și content",
    mainTitle: "Junior Frontend Developer<br>& Content Creator.",
    introTextOne:
      "Creez site-uri moderne, interfețe clare, video-uri scurte și conținut vizual pentru branduri.",
    introTextTwo:
      "Combin frontend development, structură UI și editare video pentru proiecte digitale clare, utile și vizual puternice.",

    contactBtn: "Contactează-mă →",
    projectsBtn: "Vezi proiectele →",
    phoneLabel: "Telefon:",

    statProjects: "proiecte",
    statServices: "servicii",
    statLanguages: "limbi",

    projectsLabel: "Portofoliu",
    projectsTitle: "Proiecte selectate:",
    projectsDescription:
      "Un portofoliu mixt de site-uri și editări video, cu focus pe structură, prezentare, usability și calitate vizuală.",

    projectTypeOne: "Site e-commerce",
    projectTypeTwo: "Site cafenea",
    projectTypeThree: "Sports Promo",
    projectTypeFour: "Animație logo",

    projectOneText:
      "Concept e-commerce modern cu carduri de produse, catalog, coș și layout responsive.",
    projectTwoText:
      "Concept de site pentru cafenea, cu meniu, carduri de produse și atmosferă caldă de brand.",
    projectThreeTitle: "Boxing Promo Video",
    projectThreeText:
      "Video sportiv dinamic, editat pentru ritm, tranziții curate și prezentare pe social media.",
    projectFourTitle: "Logo Motion Video",
    projectFourText:
      "Animație scurtă de logo pentru intro de brand, deschidere video și prezentare vizuală.",

    openProject: "Deschide proiectul →",
    watchVideo: "Vezi video →",

    servicesLabel: "Ce fac",
    servicesTitle: "Servicii:",
    serviceOneTitle: "Site e-commerce",
    serviceOneText:
      "Pagini de produs, structură de catalog, coș și layout responsive.",
    serviceTwoTitle: "Landing Page",
    serviceTwoText:
      "Site-uri de prezentare pentru branduri, cafenele, servicii și afaceri mici.",
    serviceThreeTitle: "Editare video",
    serviceThreeText:
      "Video-uri promo scurte, reels, animații de logo și conținut social media în DaVinci Resolve.",

    skillsLabel: "Instrumente",
    skillsTitle: "Abilități:",
    skillTwoText:
      "Structură responsive, spațiere curată și ierarhie vizuală clară.",
    skillThreeTitle: "Conținut",
    skillThreeText:
      "DaVinci Resolve, video-uri scurte, logo motion și prezentare vizuală pentru social media.",

    faqTitle: "Întrebări și răspunsuri:",
    faqOneQuestion: "Ce proiecte creezi?",
    faqOneAnswer:
      "Creez site-uri, landing page-uri, interfețe e-commerce, video-uri scurte și conținut vizual pentru social media.",
    faqTwoQuestion: "Ce tehnologii folosești?",
    faqTwoAnswer:
      "Lucrez cu HTML, CSS, JavaScript, Vue, Nuxt, WordPress, GitHub și DaVinci Resolve.",
    faqThreeQuestion: "Editezi și video-uri?",
    faqThreeAnswer:
      "Da. Editez video-uri promo, reels, animații de logo și conținut scurt pentru social media.",
    faqFourQuestion: "Cum pot lua legătura cu tine?",
    faqFourAnswer:
      "Poți apăsa Contact Me pentru numărul de telefon sau poți trimite email din blocul de contact.",

    aboutLabel: "Pe scurt",
    aboutTitle: "Despre mine:",
    aboutName: "Sunt Iaroslav Manoilov",
    aboutTextOne:
      "Sunt junior frontend developer și content creator din Moldova. Creez proiecte digitale curate, moderne și responsive, cu atenție la structură, utilizare și prezentare vizuală.",
    aboutTextTwo:
      "Focusul meu este pe site-uri, pagini e-commerce, landing page-uri, video-uri scurte și conținut de brand. Îmi place să construiesc proiecte clare, ușor de folosit și vizual puternice.",

    contactLabel: "Contact",
    contactTitle: "Ai o idee de proiect?<br>Hai să o construim clar.",
    contactText:
      "Scrie-mi și putem discuta despre site, landing page, idee e-commerce sau proiect video."
  }
};

const text = computed(() => translations[currentLanguage.value]);

const videoProjects = computed(() => [
  {
    id: "boxing",
    src: "/videos/boxing.mp4",
    tag: text.value.projectTypeThree,
    title: text.value.projectThreeTitle,
    description: text.value.projectThreeText
  },
  {
    id: "logo",
    src: "/videos/logo.mp4",
    tag: text.value.projectTypeFour,
    title: text.value.projectFourTitle,
    description: text.value.projectFourText
  }
]);

const faqItems = computed(() => [
  {
    question: text.value.faqOneQuestion,
    answer: text.value.faqOneAnswer
  },
  {
    question: text.value.faqTwoQuestion,
    answer: text.value.faqTwoAnswer
  },
  {
    question: text.value.faqThreeQuestion,
    answer: text.value.faqThreeAnswer
  },
  {
    question: text.value.faqFourQuestion,
    answer: text.value.faqFourAnswer
  }
]);

function setLanguage(language) {
  currentLanguage.value = language;
  localStorage.setItem("portfolio-main-language", language);
}

function scrollToSection(id) {
  const element = document.getElementById(id);

  if (!element) return;

  element.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function togglePhone(id) {
  openedPhoneId.value = openedPhoneId.value === id ? null : id;
}

function playPreview(event) {
  const video = event.currentTarget;

  video.currentTime = 0;
  video.play().catch(() => {});
}

function stopPreview(event) {
  const video = event.currentTarget;

  video.pause();
  video.currentTime = 0;
}

async function openVideo(src) {
  activeVideoSrc.value = src;
  isVideoOpen.value = true;
  videoKey.value += 1;

  document.body.classList.add("no-scroll");

  await nextTick();

  if (!mainVideo.value) return;

  mainVideo.value.currentTime = 0;
  mainVideo.value.load();
  mainVideo.value.play().catch(() => {});
}

function closeVideo() {
  if (mainVideo.value) {
    mainVideo.value.pause();
    mainVideo.value.currentTime = 0;
  }

  activeVideoSrc.value = "";
  isVideoOpen.value = false;
  document.body.classList.remove("no-scroll");
}

function closeOtherFaqs(event) {
  const currentItem = event.target;

  if (!currentItem.open) return;

  document.querySelectorAll("details").forEach((item) => {
    if (item !== currentItem) {
      item.removeAttribute("open");
    }
  });
}

function tiltCard(event) {
  if (window.innerWidth < 900) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const rotateY = (x / rect.width - 0.5) * 7;
  const rotateX = (y / rect.height - 0.5) * -7;

  card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
}

function resetCardTilt(event) {
  event.currentTarget.style.transform = "";
}

function handleScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  isScrolled.value = scrollTop > 70;
  scrollProgress.value = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
}

function handleMouseMove(event) {
  if (!cursorGlow.value) return;

  cursorGlow.value.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
}

function handleDocumentClick(event) {
  if (!event.target.closest(".phone-wrapper")) {
    openedPhoneId.value = null;
  }
}

function handleKeydown(event) {
  if (event.key !== "Escape") return;

  closeVideo();
  openedPhoneId.value = null;
}

onMounted(() => {
  const savedLanguage = localStorage.getItem("portfolio-main-language");

  if (savedLanguage && translations[savedLanguage]) {
    currentLanguage.value = savedLanguage;
  }

  window.addEventListener("scroll", handleScroll);
  window.addEventListener("mousemove", handleMouseMove);
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", handleKeydown);

  handleScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("mousemove", handleMouseMove);
  document.removeEventListener("click", handleDocumentClick);
  document.removeEventListener("keydown", handleKeydown);
});
</script>