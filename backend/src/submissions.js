const express = require('express');
const { PrismaClient } = require('@prisma/client');
const Joi = require('joi');

const prisma = new PrismaClient();
const router = express.Router();

const submissionSchema = Joi.object({
  aadhaar: Joi.string().pattern(/^[0-9]{12}$/).required(),
  aadhaar_name: Joi.string().required(),
  pan: Joi.string().pattern(/^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$/).required(),
  pincode: Joi.string().pattern(/^[0-9]{6}$/).required(),
  city: Joi.string().allow('', null),
  state: Joi.string().allow('', null),
});

router.post('/', async (req, res) => {
  const { error, value } = submissionSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const submission = await prisma.submission.create({ data: value });
    res.status(201).json(submission);
  } catch (e) {
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;
