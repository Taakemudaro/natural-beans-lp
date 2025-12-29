"use strict";

// menuBtn
const menuBtn = document.querySelector(".menu-button");
const menuItems = document.querySelectorAll(".header__nav-list a");
const headerNav = document.querySelector(".header__nav");
const ACTIVE_MENU = "active";
const menuBtnName = document.querySelector(".menu-button__name");
const menuBtnIcon = document.querySelector(".menu-button__icon");

const addActiveMenu = () => {
  const toggleActive = headerNav.classList.toggle(ACTIVE_MENU);
  // const containActive = headerNav.classList.contains(ACTIVE_MENU);
  if (toggleActive) {
    menuBtnName.textContent = "CLOSE";
    menuBtnIcon.classList.add(ACTIVE_MENU);
  } else {
    menuBtnName.textContent = "MENU";
    menuBtnIcon.classList.remove(ACTIVE_MENU);
  }
};
menuBtn.addEventListener("click", addActiveMenu);
menuItems.forEach((menuItem) => {
  menuItem.addEventListener("click", addActiveMenu);
});

// changeFvImage
const CLASSES = ["mv__img01", "mv__img02", "mv__img03"];
const mvImage = document.querySelector(".mv__img");
let i = 0;

const changeMvImage = () => {
  mvImage.classList.remove(CLASSES[i]);
  i = (i + 1) % CLASSES.length;
  mvImage.classList.add(CLASSES[i]);
};

setInterval(changeMvImage, 6000);

// slider
$(".slider").slick({
  infinite: true,
  speed: 8000,
  slidesToShow: 3,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear",
  swipe: false,
  arrows: false,
  pauseOnFocus: false,
  pauseOnHover: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
});

// acordion
const ACTIVE_CLASS = "is-open";
const parents = document.querySelectorAll(".question");

const acordionToggle = (e) => {
  e.currentTarget.classList.toggle(ACTIVE_CLASS);
  const child = e.currentTarget.nextElementSibling;
  child.classList.toggle(ACTIVE_CLASS);
};

for (let i = 0; i < parents.length; i++) {
  parents[i].addEventListener("click", acordionToggle);
}
