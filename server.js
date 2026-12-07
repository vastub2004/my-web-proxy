const express = require('express');
const Unblocker = require('unblocker');

const app = express();

// Настройка прокси: меняем префикс на /proxy/ и снимаем блокировки iframe
const unblocker = new Unblocker({
  prefix: '/proxy/',
  responseMiddleware: [
    function(data) {
      // Удаляем заголовки безопасности, которые запрещают открывать сайт внутри iframe
      delete data.headers['x-frame-options'];
      delete data.headers['content-security-policy'];
      delete data.headers['content-security-policy-report-only'];
    }
  ]
});

app.use(unblocker);

// Проверка, что сервер жив
app.get('/', (req, res) => {
  res.send('Прокси-сервер работает! Используйте путь /proxy/https://example.com');
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Сервер запущен на порту ${port}`);
}).on('upgrade', unblocker.onUpgrade);
