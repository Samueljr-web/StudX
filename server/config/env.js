require("dotenv").config();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: process.env.PORT || 5050,
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studexpress",
  jwtSecret: process.env.JWT_SECRET || "dev_only_secret_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  serviceFee: Number(process.env.SERVICE_FEE || 150),
};

module.exports = env;
