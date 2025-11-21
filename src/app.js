const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'devops-portfolio-api', version: '1.0.0' });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from DevOps portfolio API!' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
