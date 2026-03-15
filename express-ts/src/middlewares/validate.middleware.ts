import { Request, Response, NextFunction } from "express";
import { ZodError, ZodType } from "zod";
import { errorResponse } from "../utils/response.util";

export const validate = (schema: ZodType) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    req.body = await schema.parseAsync(req.body);
    next();
  } catch(error) {
    if(error instanceof ZodError) {
      const zodErrors = Object.fromEntries(error.issues.map(item => [item.path[0], item.message]));
      return errorResponse(res, "Bad Request", zodErrors, 400);
    }
  }
}