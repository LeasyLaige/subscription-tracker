import { Request, Response, NextFunction } from 'express';
import { JWT_SECRET } from '../config/env.js';
import jwt from 'jsonwebtoken';
import User, { UserDocument } from '../models/user.model.js';

declare module 'express-serve-static-core' {
  interface Request {
    user?: UserDocument;
  }
}

const authorize = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } 

    if (!token) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const decoded = jwt.verify(token, JWT_SECRET as string) as { userId: string };

    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    req.user = user;

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    next(error);
  }
}

export default authorize;