export default class ConflictException extends Error {
  status = 409; //trong ts có thêm khai báo kiểu và khởi tạo luôn
  name = "Conflict";
  constructor(message: string) {
    super(message);
  }
}