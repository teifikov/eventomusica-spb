const copy = {
  ru: {
    navAbout: "О нас",
    navListen: "Слушать",
    navRepertoire: "Репертуар",
    navContact: "Контакты",
    navLabel: "Разделы",
    kicker: "Санкт-Петербург",
    lead: "Струнный ансамбль для концертов, вечеров и частных событий.",
    aboutTitle: "О нас",
    about1: "Eventomusica Spb Group играет камерную программу: венская классика, музыка кино и танго.",
    about2: "Состав и короткая биография будут добавлены. Пока на странице — записи с канала коллектива.",
    listenTitle: "Слушать",
    listenNote: "Записи открываются на YouTube. Для зрителей из России позже можно добавить те же ролики на VK Видео или Rutube.",
    bregovicComposer: "Горан Брегович",
    channelLink: "Канал на YouTube",
    repertoireTitle: "Репертуар",
    contactTitle: "Контакты",
    contactLead: "Для приглашений на концерт или событие.",
    contactPending: "Телефон, почта и Telegram будут добавлены.",
  },
  en: {
    navAbout: "About",
    navListen: "Listen",
    navRepertoire: "Repertoire",
    navContact: "Contact",
    navLabel: "Sections",
    kicker: "Saint Petersburg",
    lead: "A string ensemble for concerts, evenings, and private events.",
    aboutTitle: "About",
    about1: "Eventomusica Spb Group plays a chamber program: Viennese classics, film music, and tango.",
    about2: "The lineup and a short biography will be added. For now the page holds recordings from the ensemble channel.",
    listenTitle: "Listen",
    listenNote: "The recordings open on YouTube. The same videos can later be added on VK Video or Rutube.",
    bregovicComposer: "Goran Bregovic",
    channelLink: "YouTube channel",
    repertoireTitle: "Repertoire",
    contactTitle: "Contact",
    contactLead: "For concert and event invitations.",
    contactPending: "Phone, email, and Telegram will be added.",
  },
};

function setLanguage(lang) {
  const dictionary = copy[lang];
  document.documentElement.lang = lang;
  document.querySelector(".nav").setAttribute("aria-label", dictionary.navLabel);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  localStorage.setItem("lang", lang);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage(localStorage.getItem("lang") === "en" ? "en" : "ru");
