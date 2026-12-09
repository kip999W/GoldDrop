export const renderModals = () => {
  return `
  <!-- Модальное окно: Политика конфиденциальности -->
    <dialog class="modal" id="privacy-modal">
      <div class="modal__inner">
        <div class="modal__header">
          <h2 class="modal__title">Политика конфиденциальности</h2>
          <button class="modal__close" type="button" data-close-modal>&times;</button>
        </div>
        <div class="modal__content">
          <p>Настоящая Политика конфиденциальности описывает, как GoldDrop собирает, использует и защищает вашу личную информацию.</p>
          <p>Мы собираем только те данные, которые необходимы для обработки вашего заказа (Email, игровой ID). Мы не передаем ваши данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.</p>
          <p>Используя наш сайт, вы соглашаетесь с условиями данной Политики.</p>
        </div>
      </div>
    </dialog>

    <!-- Модальное окно: Пользовательское соглашение -->
    <dialog class="modal" id="terms-modal">
      <div class="modal__inner">
        <div class="modal__header">
          <h2 class="modal__title">Пользовательское соглашение</h2>
          <button class="modal__close" type="button" data-close-modal>&times;</button>
        </div>
        <div class="modal__content">
          <p>1. Сайт GoldDrop предоставляет услуги по продаже игровой валюты для игры Standoff 2.</p>
          <p>2. Сайт не является официальным продуктом Axlebolt. Все права на игру принадлежат ее разработчикам.</p>
          <p>3. Совершая покупку, вы подтверждаете, что ознакомлены с правилами игры и берете на себя риски, связанные с блокировкой аккаунта (если таковая произойдет по вине администрации игры).</p>
        </div>
      </div>
    </dialog>
  `;
};