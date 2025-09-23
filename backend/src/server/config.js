import dotenv from "dotenv";
dotenv.config();

const configVariables = {
  stage: process.env.STAGE || "dev",
  mongoURL:
    process.env.MONGO_URL || "",
  PORT: Number(process.env.PORT) || 8080,
  JWT_SECRET: "u@s#r3tK3y12345",
};
export default configVariables;