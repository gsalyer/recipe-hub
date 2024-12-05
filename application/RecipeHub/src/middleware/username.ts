import type { Request, Response, NextFunction } from "express";

export const addUserToLocals = (req: Request, res: Response, next: NextFunction): void => {
  if (req.session && req.session.username) {
    res.locals.username = req.session.username;
  } else {
    res.locals.username = null;
  }
  next();
};
