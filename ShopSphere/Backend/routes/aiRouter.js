const express = require('express');
const aiRouter = express.Router();
const {askOpenRouter, askGemini, askOpenai} = require('../controllers/aiController');
const limiter = require('../middleware/rateLimiter');
aiRouter.post('/openrouter',limiter, askOpenRouter);
aiRouter.post('/gemini',limiter,askGemini);
aiRouter.post('/openai',limiter,askOpenai);

module.exports = aiRouter;