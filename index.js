// שרת בסיסי עם Express
const express = require('express');
const app = express();
const PORT = 3000;


// Middleware לפרסור JSON
app.use(express.json());

// GET /hello - מחזיר הודעת ברכה בפורמט JSON
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello Team' });
});

// הפעלת השרת
app.listen(PORT, () => {
  console.log(`השרת רץ על http://localhost:${PORT}`);
});
