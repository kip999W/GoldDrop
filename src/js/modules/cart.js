import rawData from '../data/json/goldData.json';
import { getCart, saveCart } from '../utils/cart-storage.js';
import { createElement } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';

const renderCartItems = () => {
  const container = document.getElementById('cart-items');
  if (!container) return;

  const cartData = getCart();
  if (cartData.length === 0) {
    container.innerHTML = '<p class="cart-empty">Ваша корзина пуста. <a href="/">Перейти к покупкам</a></p>';
    updateSummary(0, 0);
    return;
  }

  const cartProducts = cartData.map(cartItem => {
    const product = rawData.find(p => p.id === cartItem.id);
    return { ...product, quantity: cartItem.quantity };
  }).filter(Boolean);

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  cartProducts.forEach(item => {
    const card = createElement('div', 'cart-item');

    const img = createElement('img', 'cart-item__image');
    img.src = item.image;
    img.alt = item.amount + ' голды';

    const info = createElement('div', 'cart-item__info');
    info.appendChild(createElement('h3', 'cart-item__title', `${item.amount.toLocaleString('ru-RU')} голды`));
    
    const priceText = formatPrice(item.price);
    info.appendChild(createElement('p', 'cart-item__price', priceText));

    if (item.quantity > 1) {
      info.appendChild(createElement('span', 'cart-item__quantity', `x${item.quantity}`));
    }

    const removeBtn = createElement('button', 'cart-item__remove', 'Удалить');
    removeBtn.dataset.id = item.id;

    card.appendChild(img);
    card.appendChild(info);
    card.appendChild(removeBtn);
    fragment.appendChild(card);
  });

  container.appendChild(fragment);

  const total = cartProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalQuantity = cartProducts.reduce((sum, item) => sum + item.quantity, 0);
  
  updateSummary(totalQuantity, total);
};

const updateSummary = (count, total) => {
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');
  const finalTotalEl = document.getElementById('cart-final-total');

  if (countEl) countEl.textContent = count;
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (finalTotalEl) finalTotalEl.textContent = formatPrice(total);
};

const initCartActions = () => {
  const container = document.getElementById('cart-items');
  if (!container) return;

  container.addEventListener('click', (e) => {
    if (e.target.classList.contains('cart-item__remove')) {
      const idToRemove = Number(e.target.dataset.id);
      let cart = getCart();
      cart = cart.filter(item => item.id !== idToRemove);
      
      saveCart(cart); 
      
      renderCartItems();
    }
  });
};

export const initCartPage = () => {
  renderCartItems();
  initCartActions();
};