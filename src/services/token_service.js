import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../core/config.js";
import { Unathorized } from "../errors/exceptions.js";

export default class TokenService {
  constructor(service) {
    this.service = service;
  }
  generateToken(userId) {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "24h" });
  }

  validateToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (e) {
      throw new Unathorized("Invalid token");
    }
  }

  getUser(decoded) {
    try {
      if (!decoded) {
        throw new Unathorized("Invalid token")
      }
      return this.service.getUser(decoded.userId);
    } catch (e) {
      console.error("Error while getting user from token: ", decoded,  e);
      throw new Unathorized("Invalid token");
    }

  }

  getUserFromToken(token) {
    if (!token) throw new Unathorized("Missing token");
    const decoded = this.validateToken(token);
    return this.getUser(decoded);
  }
}
