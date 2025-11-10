/**
 * main.js
 * Валидация форм и базовая клиентская логика
 * для модуля А — «Разработка интерфейса пользователя»
 * Требования: без фреймворков, только нативный JS (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // === 1. Валидация формы регистрации ===
  const registrationForm = document.getElementById('registrationForm');
  if (registrationForm) {
    registrationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(this);

      let isValid = true;

      // Email
      const email = this.querySelector('[type="email"]');
      const emailValue = email.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailValue) {
        showError(email, 'Email обязателен');
        isValid = false;
      } else if (!emailRegex.test(emailValue)) {
        showError(email, 'Некорректный email');
        isValid = false;
      }

      // Имя и фамилия
      const name = this.querySelector('[placeholder="Имя"]');
      const surname = this.querySelector('[placeholder="Фамилия"]');
      if (!name.value.trim()) {
        showError(name, 'Имя обязательно');
        isValid = false;
      }
      if (!surname.value.trim()) {
        showError(surname, 'Фамилия обязательна');
        isValid = false;
      }

      // Пароли
      const password = this.querySelector('[type="password"]');
      const passwordRepeat = this.querySelectorAll('[type="password"]')[1];
      if (password.value.length < 3) {
        showError(password, 'Пароль должен быть не короче 3 символов');
        isValid = false;
      }
      if (password.value !== passwordRepeat.value) {
        showError(passwordRepeat, 'Пароли не совпадают');
        isValid = false;
      }

      // Согласие на обработку ПД
      const consent = this.querySelector('[type="checkbox"]');
      if (!consent.checked) {
        showError(consent, 'Требуется согласие на обработку персональных данных');
        isValid = false;
      }

      // Если всё в порядке
      if (isValid) {
        alert('✅ Регистрация успешно завершена!\n(В реальном проекте данные отправились бы на сервер.)');
        this.reset();
      }
    });
  }

  // === 2. Валидация формы подписки на новости ===
  const subscribeForm = document.querySelector('.subscribe-form form');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(this);

      const email = this.querySelector('[type="email"]');
      const consent = this.querySelector('[type="checkbox"]');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError(email, 'Укажите корректный email');
        return;
      }
      if (!consent.checked) {
        showError(consent, 'Требуется согласие на обработку ПД');
        return;
      }

      alert('✅ Вы успешно подписаны на новости!');
      this.reset();
    });
  }

  // === 3. Валидация формы личного кабинета ===
  const accountForm = document.getElementById('accountForm');
  if (accountForm) {
    accountForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(this);

      const competition = this.querySelector('select');
      const time = this.querySelector('[type="time"]');
      const count = this.querySelector('[type="number"]');

      if (!competition.value) {
        showError(competition, 'Выберите конкурс');
        return;
      }
      if (!time.value) {
        showError(time, 'Укажите время');
        return;
      }
      if (!count.value || count.value < 1) {
        showError(count, 'Количество должно быть ≥ 1');
        return;
      }

      alert('✅ Вы успешно записаны на конкурс!');
    });
  }

  // === Вспомогательные функции ===

  /**
   * Показывает сообщение об ошибке под полем
   * @param {HTMLElement} field — поле формы
   * @param {string} message — текст ошибки
   */
  function showError(field, message) {
    field.style.borderColor = '#ff6b6b';

    // Удаляем старую ошибку, если есть
    const oldError = field.closest('.family-member')?.querySelector('.error-msg') ||
                     field.parentNode.querySelector('.error-msg');
    if (oldError) oldError.remove();

    const error = document.createElement('div');
    error.className = 'error-msg';
    error.textContent = message;
    error.style.color = '#ff6b6b';
    error.style.fontSize = '0.85rem';
    error.style.marginTop = '0.25rem';

    // Вставляем после поля
    field.parentNode.insertBefore(error, field.nextSibling);
  }

  /**
   * Очищает все ошибки в форме
   * @param {HTMLFormElement} form
   */
  function clearErrors(form) {
    form.querySelectorAll('.error-msg').forEach(el => el.remove());
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.style.borderColor = '';
    });
  }
});