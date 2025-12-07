const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/message', (req, res) => {
  res.json({ message: "Hello from Backend" });
});

app.listen(PORT, () => {
  console.log("Backend running on port 3000");
});
