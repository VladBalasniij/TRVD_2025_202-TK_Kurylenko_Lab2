const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Підключення до MongoDB
mongoose.connect('mongodb://localhost:27017/videostudio', { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Модель користувача
const User = mongoose.model('User', new mongoose.Schema({
  username: String,
  email: String,
  password: String
}));

// Головна сторінка
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Реєстрація користувача
app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json({ success: false, message: 'Цей email уже зареєстрований!' });
  }

  const newUser = new User({ username, email, password });
  await newUser.save();

  res.json({ success: true, message: 'Реєстрація успішна! Тепер увійдіть.' });
});

// Вхід користувача
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) {
    return res.json({ success: false, message: 'Невірний email або пароль!' });
  }

  res.json({ success: true, message: `Вітаємо, ${user.username}! Вхід успішний.` });
});

app.listen(port, () => {
  console.log(`Сервер працює на http://localhost:${port}`);
});
