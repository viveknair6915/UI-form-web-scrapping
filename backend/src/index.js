const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const Joi = require('joi');
const submissionsRouter = require('./submissions.js');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.use('/api/submissions', submissionsRouter);

app.get('/', (req, res) => {
  res.send('Udyam API running');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
