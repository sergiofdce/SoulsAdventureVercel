const mongoose = require("mongoose");

let cachedConnection = null;

const connectDB = async () => {
    if (cachedConnection) {
        return cachedConnection;
    }

    if (!process.env.MONGODB_URL) {
        throw new Error("MONGODB_URL no está definida");
    }

    cachedConnection = await mongoose.connect(process.env.MONGODB_URL);
    return cachedConnection;
};

module.exports = connectDB;
