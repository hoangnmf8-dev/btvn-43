import express, { NextFunction, Request, Response } from "express";
import authRouter from "./routes/auth.route";
import { errorResponse } from "./utils/response.util";
import { HttpError } from "./types/user.type";
const server = express();
const PORT = 3000;

server.use(express.json());
server.use("/api", authRouter);
server.use((req: Request, res: Response, next: NextFunction) => {
  errorResponse(res, "Not Found", {
    exception: "Page not found"
  }, 404);
})

server.use((error: HttpError, req: Request, res: Response, next: NextFunction) => {
  if(error.status === 409) {
    return errorResponse(res, error.name, {
      exception: error.message
    }, error.status)
  } 
  if(error.status === 400) {
    return errorResponse(res, error.name, {
      exception: error.message
    }, error.status)
  }
  errorResponse(res, "Internal Server Error", {
    exception: ""
  })
})

server.listen(PORT, () => {
  console.log(`Đang chạy với cổng ${PORT}`);
})