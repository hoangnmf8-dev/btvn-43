import { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service";
import { successResponse } from "../utils/response.util";

export const authController = {
  register: (req: Request, res: Response, next: NextFunction): void => {
    try {
      const user = authService.createUser(req.body);
      successResponse(res, user, "Register successful", 201)
    } catch(error) {
      if(error instanceof Error) {
        next(error);
      }
    }
  },
  login: (req: Request, res: Response, next: NextFunction): void => {
    try {
      const user = authService.getUser(req.body);
      successResponse(res, user, "Login successful", 200);
    } catch(error) {
      if(error instanceof Error) {
        next(error);
      }
    }
  }
}