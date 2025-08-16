const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
const profileRoutes = require('./routes/Profiles');
app.use('/profiles', profileRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Backend is running 🚀 Go to /profiles or /profiles/html');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
  .on('error', (err) => {
    console.error('Server error:', err);
  });

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
});
