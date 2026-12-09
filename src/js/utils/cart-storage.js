const CART_KEY = 'golddrop-cart';

export const getCart = () => {
  try {
    const data = localStorage.getItem(CART_KEY);
    if (!data || data === 'undefined') 
      return [];
    
    return JSON.parse(data);
  } catch (error) {
    console.error('[CART] Ошибка чтения корзины:', error);
    return [];
  }
};

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateHeaderCount();
};

export const addToCart = (productId) => {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem)
    existingItem.quantity += 1;
  else
    cart.push({ id: productId, quantity: 1 });

  saveCart(cart);
};

export const updateHeaderCount = () => {
  const countEl = document.querySelector('.header__cart-count');
  if (!countEl)
    return;

  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = totalItems;
};