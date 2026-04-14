const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Привіт! Це мій власний сервер на AWS </h1> <p>Завдання з Docker виконано успішно!</p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
