import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/700.css';

import '../scss/main.scss';

import { renderHeader, initScrollEffect, initBurgerMenu, initActiveMenu } from './modules/header';
import { initTheme } from './modules/theme';
import { initCartPage } from './modules/cart';
import { updateHeaderCount } from './utils/cart-storage';
import { initModals } from './modules/modal/modal';

const initHeader = () => {
  const header = document.getElementById('header');
  if (header) {
    header.innerHTML = renderHeader();
    initScrollEffect();
    initBurgerMenu();
    initActiveMenu();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initTheme();
  initCartPage();
  updateHeaderCount();
  initModals();
});