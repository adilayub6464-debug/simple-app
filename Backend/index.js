const express = require('express');
const app = express();
const PORT = 5000;

app.get('/api/message', (req, res) => {
  res.json({ message: "Hello From Backend" });
});

app.listen(PORT, () => {
  console.log("Backend running on port 3000");
});
