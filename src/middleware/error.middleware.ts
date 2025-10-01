import { Request, Response, NextFunction } from "express";

type CustomError = Error & {
  statusCode?: number; 
  code?: number; 
  name?: string; 
  value?: string; 
  errors?: Record<string, unknown>;
};

const errorMiddleware = (err: CustomError, req: Request, res: Response, next: NextFunction) => {
  try {
    let error: CustomError = { ...err };

    error.message = err.message;

    console.error(err);

    // Mongoose bad ObjectId
    if (err.name === "CastError") {
      const message = `Resource not found with id of ${err.value}`;
      error = new Error(message);
      error.statusCode = 404;
    }

    // Mongoose duplicate key
    if (err.code === 11000) {
      const message = 'Duplicate field value entered';
      error = new Error(message);
      error.statusCode = 400;
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors ?? {}).map((val) => (val as { message: string }).message);
      error = new Error(message.join(', '));
      error.statusCode = 400;
    }

    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message || 'Server Error'
    })
  } catch (error) {
    next(error);
  }
};

export default errorMiddleware;
