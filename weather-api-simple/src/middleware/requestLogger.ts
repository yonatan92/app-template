import { Request, Response, NextFunction } from "express";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress || "unknown";

  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);

  // Log request body if it exists
  if (req.body && Object.keys(req.body).length > 0) {
    console.log(
      `[${timestamp}] Request Body:`,
      JSON.stringify(req.body, null, 2)
    );
  }

  // Log query parameters if they exist
  if (req.query && Object.keys(req.query).length > 0) {
    console.log(
      `[${timestamp}] Query Params:`,
      JSON.stringify(req.query, null, 2)
    );
  }

  // Log headers (optional - uncomment if needed)
  // console.log(`[${timestamp}] Headers:`, JSON.stringify(req.headers, null, 2));

  next();
};
