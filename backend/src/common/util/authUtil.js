import  config  from "../../server/config";
import jwt from "jsonwebtoken";

export function generateToken(userId, email) {
  const payload = { userId, email };
  const secret = config.JWT_SECRET;
  return jwt.sign(payload, secret);
}
