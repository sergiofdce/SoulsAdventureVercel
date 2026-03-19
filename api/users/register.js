// Adaptación para Vercel Serverless Function (CommonJS)
const { register } = require('../../backend/db/controllers/userController');
const connectDB = require('../../backend/db/connect');

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    await connectDB();
    await register(req, res);
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
};
