import BadRequest from "../exceptions/badRequest.exception";
import ConflictException from "../exceptions/conflict.exception";
import { LoginUserData, ResponseUser, User, UserData } from "../types/user.type";

const users: User[] = [
  {
    id: 0,
    email: "johndoe@gmail.com",
    password: "password123",
    fullName: "John Doe",
  },
];

export const authService = {
  createUser: (userData: UserData): ResponseUser => {
    const isExistUser = users.find((user) => {
      if (user.email === userData.email) {
        return true;
      }
      return false;
    });
    if (isExistUser) {
      throw new ConflictException("The account already exists!");
    }
    users.push({
      id: (users[users.length - 1]?.id ?? -1) + 1,
      ...userData,
    });
    return {
      email: userData.email,
      fullName: userData.fullName,
    };
  },
  getUser: (userData: LoginUserData): ResponseUser => {
    const isExistUser = users.find(user => {
      if(user.email === userData.email) {
        return true;
      }
      return false;
    });

    if(!isExistUser) {
      throw new BadRequest("The account has not been registered!");
    }
    return {
      email: isExistUser.email,
      fullName: isExistUser.fullName
    };
  }
};
