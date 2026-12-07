import reviewsData from '../data/json/reviwsData.json';
import { createElement } from '../utils/dom';

const createReviewCard = (review) => {
  const card = createElement('div', 'review-card');
  const header = createElement('div', 'review-card__header');
  const avatar = createElement('div', 'review-card__avatar', review.name.charAt(0));
  header.appendChild(avatar);

  const userBlock = createElement('div', 'review-card__user');
  const name = createElement('h4', 'review-card__name', review.name);
  userBlock.appendChild(name);

  const starsBox = createElement('div', 'review-card__stars');
  for (let i = 1; i <= 5; i++) {
    const isFaild = i <= review.rating;
    const star = createElement('span', isFaild ? 'star--filled' : 'star--empty', '★');
    starsBox.appendChild(star);
  }

  userBlock.appendChild(starsBox);
  header.appendChild(userBlock);
  card.appendChild(header);

  const text = createElement('p', 'review-card__text', review.text);
  card.appendChild(text);

  return card;
};

export const initReviews = () => {
  const trackTop = document.querySelector('.reviews__track--top');
  const trackBottom = document.querySelector('.reviews__track--bottom');

  if (!trackTop || !trackBottom) {
    console.warn('[REVIEWS] Элементы бегущей строки не найдены на странице.');
    return;
  }

  const half = Math.ceil(reviewsData.length / 2);
  const topReviews = reviewsData.slice(0, half);
  const bottomReviews = reviewsData.slice(half);

  const fillTrack = (track, data) => {
    track.innerHTML = '';

    const fragment = document.createDocumentFragment();
    [...data, ...data].forEach(review => {
      fragment.appendChild(createReviewCard(review));
    });

    track.appendChild(fragment);
  };

  fillTrack(trackTop, topReviews);
  fillTrack(trackBottom, bottomReviews);
};