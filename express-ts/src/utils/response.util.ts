import { Response } from "express";
import { ResponseUser, ErrorResponse, LoginUserData } from "../types/user.type";

export const successResponse = (res: Response, data: ResponseUser | LoginUserData, message: string, status = 200) => {
  return res.status(status).json({
    success: true,
    message, 
    data
  });
}

export const errorResponse = (res: Response, message: string, errors: ErrorResponse, status = 500) => {
  return res.status(status).json({
    success: false,
    message, 
    errors
  });
} 

