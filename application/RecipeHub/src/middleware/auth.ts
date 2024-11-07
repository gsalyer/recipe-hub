import type { Request, Response, NextFunction } from "express";

export const getAuth = (req: Request, res: Response, next: NextFunction): void => {
  if (req.session.userId !== undefined){
    next();
  }
  else {
    res.redirect("/login");
  }
};
