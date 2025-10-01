import aj from "../config/arcjet.js";
import { Request, Response, NextFunction } from "express";

const arcjetMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const decision = await aj.protect(req, { requested: 1 });

    if(decision.isDenied()) {
      if(decision.reason.isRateLimit()) {
        return res.status(429).json({ success: false, message: 'Too many requests, please try again later.' });
      }
      if(decision.reason.isBot()) {
        return res.status(403).json({ success: false, message: 'Bot detected.' });
      }
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    next();
  } catch (error) {
    console.error('Arcjet middleware error:', error);
    next(error);
  }
};

export default arcjetMiddleware;