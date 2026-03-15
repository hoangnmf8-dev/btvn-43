export default class BadRequest extends Error {
  status = 400;
  name = "Bad Request";
  constructor(message: string) {
    super(message);
  }
}