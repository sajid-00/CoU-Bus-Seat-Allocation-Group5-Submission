require('dotenv').config();
const express = require('express');
const healthRoutes = require('./routes/health.routes');
const app = express();
app.use(express.json());
app.use('/health', healthRoutes);

// Members add their feature routers here during integration.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Group 5 API listening on ${port}`));
