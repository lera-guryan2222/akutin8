const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/hello', (req, res) => {
  res.status(200).json({ message: 'Hello, world!' });
});

// НОВЫЙ ENDPOINT - добавьте это
app.get('/api/goodbye', (req, res) => {
  res.status(200).json({ message: 'Goodbye, world!' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;