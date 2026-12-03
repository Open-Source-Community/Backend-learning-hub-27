import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyToken } from "../utils/token";
import { realpathSync } from "fs";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")){
     res.status(401).json({message:"No token provided"})
     return;
  }
  const token = authHeader.split(" ")[1];
  if (!token)
  {
     res.status(401).json({message:"No token provided"})
     return;
  }
  try
  { 
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  }catch
  {
    res.status(401).json({message: "Invalid or expired token"})
  
  }
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    if(req.user?.role !== role)
    {
       res.status(403).json({message:"Forbidden"});
       return;
    }
    next()
  };
};
