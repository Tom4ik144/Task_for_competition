const express = require('express');
const path = require('path');
const app = express();
const PORT = 80;

//Раздаём статику из папки сборки
app.use(express.static(path.join(__dirname, 'build')));

// Fallback для SPA: все маршруты index.html
app.get('*', (req, res) => {
	res.sendFile(path.join(__dirname, 'build','index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
	console.log('Второй модуль запущен');
});
