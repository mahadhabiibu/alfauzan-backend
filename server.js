const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected - AL-FAUZAN'))
  .catch(err => console.log('❌ MongoDB Error:', err));

const News = mongoose.model('News', new mongoose.Schema({
  title: String,
  category: String,
  image: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
}));

app.get('/api/news', async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.json(news);
});

app.post('/api/news', async (req, res) => {
  const newNews = new News(req.body);
  await newNews.save();
  res.json(newNews);
});

app.delete('/api/news/:id', async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.get('/', (req, res) => {
  res.send('AL-FAUZAN ISLAM MEDIA Backend is LIVE!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));