import rawData from '../data/json/goldData.json';
import { addToCart } from '../utils/cart-storage.js';
import { createElement } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';

const getGoldData = async () => {
  try {
    const processedData = rawData.map(item => {
      const discount = item.oldPrice
        ? Math.round((1 - item.price / item.oldPrice) * 100)
        : null;

      return {
        ...item,
        discount,
        title: `${item.amount.toLocaleString('ru-RU')} голды`,
      };
    });

    return processedData;
  } catch (error) {
    console.error('[DATA] Ошибка при получении данных о товарах: ', error);
    return [];
  }
};

const createPricingCard = (item) => {
  const card = createElement('li', 'pricing__card');

  const titleId = `pack-${item.id}-title`;
  card.setAttribute('aria-labelledby', titleId);

  if (item.image) {
    const image = createElement('img', 'pricing__image');
    image.src = item.image;
    image.alt = `Пакет ${item.amount} голды`;
    image.loading = 'lazy';

    card.appendChild(image);
  }

  const title = createElement('h3', 'pricing__title', item.title);
  title.id = titleId;
  card.appendChild(title);

  const box = createElement('div', 'pricing__price-box');
  const price = createElement('ins', 'pricing__price', formatPrice(item.price));
  box.appendChild(price);

  if (item.oldPrice)
    box.appendChild(createElement('del', 'pricing__price-old', formatPrice(item.oldPrice)));

  card.appendChild(box);

  const button = createElement('button', 'btn btn--primary btn--full pricing__btn', 'Купить');
  button.type = 'button';
  button.dataset.id = item.id;
  button.setAttribute('aria-label', `Купить ${item.amount} голды за ${item.price} рублей`);
  card.appendChild(button);

  return card;
};

export const initPricing = async () => {
  const container = document.getElementById('pricing__grid');
  if (!container) 
    return;

  container.innerHTML = '<li class="pricing__loader">Загрузка товаров...</li>';

  try {
    const products = await getGoldData();
    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = '<li class="pricing__error">Товары временно недоступны.</li>';
      return;
    }

    const fragment = document.createDocumentFragment();
    products.forEach(product => {
      fragment.appendChild(createPricingCard(product));
    });
    container.appendChild(fragment);

    container.addEventListener('click', (event) => {
      const btn = event.target.closest('.pricing__btn');
      if (!btn) return;

      const productId = Number(btn.dataset.id);
      addToCart(productId);
      
      const originalText = btn.textContent;
      btn.textContent = 'Добавлено ✓';
      btn.style.backgroundColor = 'var(--success)';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
      }, 1500);
    });

  } catch (error) {
    console.error('[PRICING] Ошибка рендеринга: ', error);
    container.innerHTML = '<li class="pricing__error">Произошла ошибка при загрузке.</li>';
  }
};