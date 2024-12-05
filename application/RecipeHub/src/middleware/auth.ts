import type { Request, Response, NextFunction } from "express";

//This one checks for sessions, we will use this to protect certain pages
export const getAuth = (req: Request, res: Response, next: NextFunction): void => {
  if (req.session.userId !== undefined){
    next();
  }
  else {
    res.redirect("/login");
  }
};

//This one is for setting the isLogged variable, we want to separate this from getAuth
//Because the nav bar isn't protected and we want it to display logout instead of login.
export const setIsLogged = (req: Request, res: Response, next: NextFunction): void => {

  // console.log(res.locals.isLogged);
  // console.log(req.session);
  // console.log(req.sessionID);
  // console.log(req.session.userId);
  
  if (req.session.userId !== undefined){
    res.locals.isLogged = true;
  }

  next();
}
