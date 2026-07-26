const express = require('express');
const cors = require('cors');
require('dotenv').config();
const weatherRoutes = require('./src/routes/weather');
const historyRoutes = require('./src/routes/history');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});
app.use('/api/weather', weatherRoutes);
app.use('/api/history', historyRoutes);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});