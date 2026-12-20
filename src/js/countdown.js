const countdown = document.querySelector('.js-countdown');

export function startDispatchCountdown(duration) {
  // Обчисліть endTime і поверніть новий Promise.
  // Усередині промісу запустіть setInterval().
  // Обчислюйте timeLeft і seconds та показуйте залишок часу.
  // Після завершення зупиніть інтервал і викличте resolve().
  const endTime = Date.now() + duration;
  return new Promise(resolve => {
    const intervalId = setInterval(() => {
      // Обчисліть timeLeft.
      // Переведіть timeLeft у секунди.
      // Перевірте завершення відліку.
      // Покажіть seconds у countdown.
      const timeLeft = endTime - Date.now();
      const seconds = Math.ceil(timeLeft / 1000);
      if (seconds <= 0) {
        clearInterval(intervalId);
        countdown.textContent = 'Доставку завершено';
        resolve();
        return;
      }
      countdown.textContent = `До завершення доставки: ${seconds} с`;
    }, 1000);
  });
}

// Для перевірки функції тимчасово приберіть коментар:
// startDispatchCountdown(10000);
