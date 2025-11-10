// server.js
const express = require('express');
const path = require('path');
const app = express();

// Порт: 80 по умолчанию (или из переменной окружения)
const PORT = process.env.PORT || 80;

// Раздача статических файлов из папки 'public'
app.use(express.static(path.join(__dirname, 'public'), {
  extensions: ['html'], // позволяет запрашивать /index вместо /index.html
  index: false          // отключает автоиндексацию директорий
}));

// Обработка всех маршрутов: если файл не найден — отдаём 404.html
app.get('*', (req, res) => {
  const filePath = path.join(__dirname, 'public', req.url);

  // Проверяем, существует ли файл
  res.sendFile(filePath, (err) => {
    if (err && err.code === 'ENOENT') {
      // Файл не найден → 404.html
      res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
    } else if (err) {
      // Другая ошибка (например, нет прав)
      console.error('Ошибка сервера:', err);
      res.status(500).send('Внутренняя ошибка сервера');
    }
    // Если ошибки нет — файл уже отправлен
  });
});

// Запуск сервера
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на http://<IP_ВМ>:${PORT}`);
  console.log('Сайт доступен в локальной сети.');
});
