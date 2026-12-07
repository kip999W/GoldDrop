export const initContactForm = () => {
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('formSuccess');

  if (!form || !successBox) {
    console.warn('[CONTACT] Форма или блок успеха не найдены.');
    return;
  }

  const validators = {
    email: (value) => {
      if (!value.trim())
        return 'Укажите email';
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(value))
        return 'Введите корректный email';
      
      return null;
    },
    message: (value) => {
      const trimmed = value.trim();
      if (!trimmed)
        return 'Введите сообщение';

      const minLength = 10, maxLength = 1000;
      if (trimmed.length < minLength)
        return 'Сообщение слишком короткое (мин. 10 символов)';

      if (trimmed.length > maxLength)
        return 'Сообщение слишком длинное (макс. 1000 символов)';

      return null;
    },
  };

  const setError = (fieldName, errorText) => {
    const group = form.querySelector(`[data-field="${fieldName}"]`);
    const errorEl = form.querySelector(`[data-error="${fieldName}"]`);
    const input = group.querySelector('input, textarea');

    if (errorText) {
      group.classList.add('form__group--error');
      input.classList.add('form__input--error');
      errorEl.textContent = errorText;
    } else {
      group.classList.remove('form__group--error');
      input.classList.remove('form__input--error');
      errorEl.textContent = '';
    }
  };

  const validateField = (fieldName) => {
    const group = form.querySelector(`[data-field="${fieldName}"]`);
    const input = group.querySelector('input, textarea');
    const errorText = validators[fieldName](input.value);
    
    setError(fieldName, errorText);

    return !errorText;
  };

  Object.keys(validators).forEach(fieldName => {
    const group = form.querySelector(`[data-field="${fieldName}"]`);
    const input = group.querySelector('input, textarea');

    input.addEventListener('blur', () => validateField(fieldName));
    input.addEventListener('input', () => {
      if (group.classList.contains('form__group--error')) {
        validateField(fieldName);
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const isValid = Object.keys(validators).every(validateField);
    if (!isValid) {
      const firstError = form.querySelector('.form__group--error input, .form__group--error textarea');
      if (firstError) 
        firstError.focus();
      return;
    }

    const submitBtn = form.querySelector('.form__submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      form.reset();
      successBox.classList.add('form__success--visible');
      
      setTimeout(() => {
        successBox.classList.remove('form__success--visible');
      }, 5000);

    } catch (error) {
      console.error('[CONTACT] Ошибка отправки:', error);
      alert('Не удалось отправить сообщение. Попробуйте позже.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить';
    }
  });
};