"use strict";

// Selecting elements from page
const menuOpenButton = document.querySelector("#menu-open-button");
const menuBar = document.querySelector("header .nav-bar .nav-menu");
const menuCloseButton = document.querySelector("#menu-close-button");
const bodyMain = document.querySelector("main");
const menuList = document.querySelector(".menu-list");
const slides = document.querySelectorAll(".slides");
const rightBtn = document.querySelector(".slider__btn--right");
const leftBtn = document.querySelector(".slider__btn--left");
const aboutSection = document.querySelector(".about-section");
const header = document.querySelector("header");
const heroSection = document.querySelector(".hero-section");
const allSections = document.querySelectorAll(".section-common");

// Adding Funtions

// Menu Open-Close Funtion
const menuOpenClose = function (value = -450) {
  menuBar.style.left = `${value}px`;
};

// Adding Events

// ----------|| MENU ||---------

// Open menu
menuOpenButton.addEventListener("click", function () {
  if (menuBar.style.left === "0px") {
    menuOpenClose();
  } else {
    menuOpenClose(0);
  }
});

// Close Menu
menuCloseButton.addEventListener("click", function (e) {
  menuOpenClose();
});

bodyMain.addEventListener("click", function (e) {
  menuOpenClose();
});

// Close Menu When Click On specific button

menuBar.addEventListener("click", function (e) {
  if (!e.target.classList.contains("nav-link")) return;
  menuOpenClose();
});

// Menu Add Itema Funtionality

const menuItems = [
  {
    itemTitle: "Basundi Chai",
    itemInfo: "A rich, cardamom-flavored tea reduced to a creamy consistency.",
    itemImage: "./menu-items-images/basundi-chai.png",
  },
  {
    itemTitle: "Bun Maska",
    itemInfo: "Soft bun filled with patty, vegetables, cheese, and sauces.",
    itemImage: "./menu-items-images/ban-maska.jpg",
  },
  {
    itemTitle: "Cold Coffee",
    itemInfo:
      "A Maharashtra staple—thick, blended coffee served in a glass, often with a scoop of vanilla ice cream or chocolate syrup.",
    itemImage: "./images/cold-beverages.png",
  },
  {
    itemTitle: "Desserts",
    itemInfo: "Sweet dishes served after meals, perfect for a delicious treat.",
    itemImage: "./images/desserts.png",
  },
  {
    itemTitle: "Miso Caramel Latte",
    itemInfo:
      "A classic latte topped with a savory-sweet miso-infused cold foam and a sprinkle of black lava salt.",
    itemImage: "./images/misoCaramelLatte.png",
  },
  {
    itemTitle: "Faluda",
    itemInfo:
      "A classic latte topped with a savory-sweet miso-infused cold foam and a sprinkle of black lava salt.",
    itemImage: "./images/faluda.png",
  },
];
menuList.innerHTML = "";
menuItems.forEach(function (curr, i) {
  const item = `<li class="menu-item">
              <div class="menu-item-image-wrapper">
                <img src="${curr.itemImage}" alt="menu-item-image" />
              </div>
              <div class="menu-title-wrapper">
                <h3 class="menu-title">${curr.itemTitle}</h3>
              </div>
              <div class="menu-item-description-wrapper">
                <div class="menu-item-description-wrapper">
                  <p class="menu-item-description section-content">
                  ${curr.itemInfo}
                  </p>
                </div>
              </div>
            </li>`;
  menuList.insertAdjacentHTML("beforeend", item);
});

// Making slider section working

// Selecting variables

let currentSlide = 0;

// GOTO SLIDE FUNTION
const gotoSlide = function (currentSlide) {
  slides.forEach(function (cs, index) {
    cs.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
  });
};

const nextSlide = function () {
  if (currentSlide === slides.length - 1) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }
  gotoSlide(currentSlide);
};

const prevSlide = function () {
  if (currentSlide === 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide--;
  }
  gotoSlide(currentSlide);
};

// Initial condition
gotoSlide(0);

// Right Butoon Logic
rightBtn.addEventListener("click", nextSlide);

// Left Button Logic
leftBtn.addEventListener("click", prevSlide);

// Adding Smmoth Scroll

menuBar.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.classList.contains("nav-link")) {
    const currentElement = e.target.getAttribute("href");
    document
      .querySelector(currentElement)
      .scrollIntoView({ behavior: "smooth" });
  }
});

// Reavealing Sections On Scroll

const sectionObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(function (currEntry) {
      if (currEntry.isIntersecting) {
        currEntry.target.classList.remove("section-animate");
        observer.unobserve(currEntry.target);
      }
    });
  },
  {
    threshold: 0,
    // rootMargin: "-100px",
  },
);

allSections.forEach(function (currentSection, index) {
  currentSection.classList.add("section-animate");
  sectionObserver.observe(currentSection);
});

// Reavealing Sections On Scroll -- For Menu Section
const menuItem = document.querySelectorAll(".menu-item");
menuItem.forEach(function (currentSection, index) {
  currentSection.classList.add("section-animate");
  sectionObserver.observe(currentSection);
});
