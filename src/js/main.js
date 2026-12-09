import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/700.css';

import '../scss/main.scss';

import { renderHeader, initScrollEffect, initBurgerMenu, initActiveMenu } from './modules/header';
import { initSmoothScroll } from './modules/scroll';
import { initTheme } from './modules/theme';
import { initPricing } from './modules/pricing';
import { initReviews } from './modules/reviews';
import { initContactForm } from './modules/contact';
import { updateHeaderCount } from './utils/cart-storage';
import { initModals } from './modules/modal/modal';

const initHeader = () => {
  const header = document.getElementById('header');
  if (header) 
    header.innerHTML = renderHeader();
  else {
    console.warn('[HEADER] Элемент с id "header" не найден на странице.');
    return;
  }

  initScrollEffect();
  initBurgerMenu();
  initActiveMenu();
};

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initSmoothScroll();
  initTheme();
  initPricing();
  initReviews();
  initContactForm();
  updateHeaderCount();

  initModals();
});