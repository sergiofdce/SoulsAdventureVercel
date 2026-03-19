const { getPlayerData } = require('../../backend/db/controllers/userController');
const { auth } = require('../../backend/db/middleware/auth');
const connectDB = require('../../backend/db/connect');

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    await connectDB();
    await auth(req, res, async () => {
      await getPlayerData(req, res);
    });
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
};
