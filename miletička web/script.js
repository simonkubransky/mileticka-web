// Obsah kariet si viete jednoducho meniť priamo v týchto poliach.
const aktuality = [
  {
    tag: "Oznam",
    title: "Počas Veľkej noci je trhovisko zatvorené",
    description:
      "Počas Veľkej noci od piatka 3. apríla do pondelka 6. apríla 2026 bude trhovisko zatvorené. Opäť otvoríme v utorok 7. apríla 2026.",
    date: "03. - 06. apríl 2026",
  },
  {
    tag: "Nové mená",
    title: "Do trhu pribúdajú nové stánky a lokálne značky",
    description:
      "Miletička dáva priestor ľuďom, ktorí prinášajú poctivé produkty, vlastný rukopis a prirodzený kontakt.",
    date: "12. apríl 2026",
  },
  {
    tag: "Komunita",
    title: "Komunitný stôl, susedia a dlhšie rána",
    description:
      "Hudba, sezónne jedlo, rozhovory a atmosféra, v ktorej sa trhovisko prirodzene prepája s mestom.",
    date: "19. apríl 2026",
  },
  {
    tag: "V meste",
    title: "Jarný program pod holým nebom",
    description:
      "Ochutnávky, malé gastro koncepty a momenty, ktoré ukazujú Miletičku ako autentickú súčasť Bratislavy.",
    date: "27. apríl 2026",
  },
];

const podujatia = [
  {
    day: "18",
    month: "APR",
    title: "Farmárska sobota",
    description:
      "Ranný trh, sezónna ponuka a predajcovia, kvôli ktorým sa Miletička oplatí aj na dlhší víkendový okruh.",
    meta: "09:00 - 14:00",
  },
  {
    day: "25",
    month: "APR",
    title: "Komunitný stôl na Miletičke",
    description:
      "Spoločné jedlo, susedia, rozhovory a neformálne stretnutie priamo medzi stánkami.",
    meta: "10:30 - 13:00",
  },
  {
    day: "09",
    month: "MÁJ",
    title: "Hudba na trhu",
    description:
      "Podvečerný program s hudbou, malým gastro výberom a atmosférou, ktorá prepája trhovisko s mestom.",
    meta: "18:00 - 21:00",
  },
  {
    day: "16",
    month: "MÁJ",
    title: "Gastro market walk",
    description:
      "Ochutnávky, krátke zastavenia pri predajcoch a spoločné objavovanie chutí Miletičky.",
    meta: "11:00 - 13:30",
  },
];

// Pri napojení na reálny feed stačí nahradiť placeholder assety za skutočné URL alebo lokálne obrázky.
const instagramPosts = [
  {
    image: "./assets/ig-post-01.png",
    title: "Janko",
    subtitle: "portréty ľudí a vizuál s papierovou táckou",
  },
  {
    image: "./assets/ig-post-02.png",
    title: "Dôvod, prečo mám otvorené bistro.",
    subtitle: "silný čiernobiely post s hot pink rukopisom",
  },
  {
    image: "./assets/ig-post-03.png",
    title: "Mám rodinu a psa a susedov",
    subtitle: "produkt, ľudia a komunitný tón komunikácie",
  },
  {
    image: "./assets/ig-post-04.png",
    title: "Billy Barman Tour",
    subtitle: "eventový post s ručne písanou vizuálnou značkou",
  },
];

const updatesGrid = document.querySelector("#updates-grid");
const eventsCalendar = document.querySelector("#events-calendar");
const instagramGrid = document.querySelector("#instagram-grid");
const year = document.querySelector("#year");
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (updatesGrid) {
  updatesGrid.innerHTML = aktuality
    .map(
      (item) => `
        <article class="update-card reveal">
          <div class="update-meta">
            <span class="update-tag">${item.tag}</span>
            <span>${item.date}</span>
          </div>
          <div>
            <strong>${item.title}</strong>
            <p>${item.description}</p>
          </div>
          <a class="card-link" href="#podujatia">Viac info</a>
        </article>
      `
    )
    .join("");
}

if (eventsCalendar) {
  eventsCalendar.innerHTML = podujatia
    .map(
      (event) => `
        <article class="event-card reveal">
          <div class="event-date">
            <strong>${event.day}</strong>
            <span>${event.month}</span>
          </div>
          <div class="event-body">
            <strong>${event.title}</strong>
            <p>${event.description}</p>
            <span class="event-meta">${event.meta}</span>
          </div>
        </article>
      `
    )
    .join("");
}

if (instagramGrid) {
  instagramGrid.innerHTML = instagramPosts
    .map(
      (post) => `
        <article class="instagram-card reveal">
          <img src="${post.image}" alt="${post.title}" />
          <div class="instagram-overlay">
            <strong>${post.title}</strong>
            <span>${post.subtitle}</span>
          </div>
        </article>
      `
    )
    .join("");
}

if (year) {
  year.textContent = new Date().getFullYear();
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}

const toggleMenu = () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
};

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", toggleMenu);

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const onScroll = () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
};

if (header) {
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
