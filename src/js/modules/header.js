export const initScrollEffect = () => {
  const header = document.querySelector('.header');
  if (!header) {
    console.warn('[HEADER] Элемент с классом .header не найден.');
    return;
  }

  const SCROLL_THRESHOLD = 80;
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
};

export const initBurgerMenu = () => {
  const navList = document.querySelector('.header__nav');
  const burger = document.querySelector('.burger');

  if (!navList) {
    console.warn('[HEADER] Элемент с классом .header__nav не найден.');
    return;
  } else if (!burger) {
    console.warn('[HEADER] Элемент с классом .burger не найден.');
    return;
  }

  const toggleMenu = () => {
    const isOpen = navList.classList.toggle('header__nav--open');
    burger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    navList.classList.remove('header__nav--open');
    burger.classList.remove('active');
    document.body.style.overflow = '';
  };

  const handleEscapeKey = (event) => {
    if (event.key === 'Escape' && navList.classList.contains('header__nav--open')) 
      closeMenu();
  };

  const handleResize = () => {
    if (window.innerWidth >= 768 && navList.classList.contains('header__nav--open'))
      closeMenu();
  };
  
  const handleClickLink = (event) => {
    if (event.target.tagName === 'A' && navList.classList.contains('header__nav--open'))
      closeMenu();
  };

  burger.addEventListener('click', toggleMenu);
  window.addEventListener('keydown', handleEscapeKey);
  window.addEventListener('resize', handleResize);
  navList.addEventListener('click', handleClickLink);

  return () => {
    burger.removeEventListener('click', toggleMenu);
    window.removeEventListener('keydown', handleEscapeKey);
    window.removeEventListener('resize', handleResize);
    navList.removeEventListener('click', handleClickLink);
  };
};

export const initActiveMenu = () => {
  const navLinks = document.querySelectorAll('.header__nav-link');
  if (!navLinks.length) {
    console.warn('[HEADER] Элементы .header__nav-link не найдены.');
    return;
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));

      this.classList.add('active');
    });
  });
};

export const renderHeader = () => `
  <header class="header">
      <div class="container header__container">
        <a href="/" class="header__logo">
          Gold<span>Drop</span>
        </a>

        <nav class="header__nav">
          <ul class="header__nav-list">
            <li class="header__nav-item">
              <a href="#hero" class="header__nav-link active">Главная</a>
            </li>
            <li class="header__nav-item">
              <a href="#pricing" class="header__nav-link">Купить голду</a>
            </li>
            <li class="header__nav-item">
              <a href="#howItWorks" class="header__nav-link">Как это работает</a>
            </li>
            <li class="header__nav-item">
              <a href="#reviews" class="header__nav-link">Отзывы</a>
            </li>
            <li class="header__nav-item">
              <a href="#faq" class="header__nav-link">FAQ</a>
            </li>
            <li class="header__nav-item">
              <a href="#contact" class="header__nav-link">Контакты</a>
            </li>
          </ul>
        </nav>

        <div class="header__actions">
          <a href="/cart.html" class="header__cart" aria-label="Корзина">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1"></circle>
              <circle cx="19" cy="21" r="1"></circle>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
            </svg>
            <span class="header__cart-count">0</span>
          </a>

          <button class="theme-toggle" id="themeToggle" aria-label="Переключить тему">
            <svg class="theme-toggle__icon theme-toggle__icon--sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>

            <svg class="theme-toggle__icon theme-toggle__icon--moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </button>

          <button class="burger" id="burgerMenu" aria-label="Открыть меню">
            <span class="burger__line"></span>
            <span class="burger__line"></span>
            <span class="burger__line"></span>
          </button>
        </div>
      </div>
    </header>
`;