export interface HttpError extends Error {
  status?: number;
  message?: string;
}

export type User = {
  id: number,
  email: string,
  password: string,
  fullName: string
};

export type UserData = {
  email: string,
  password: string,
  fullName: string
}

export type LoginUserData = {
  email: string,
  password: string
}

export type ResponseUser = {
  email: string,
  fullName: string
}

export type ZodException = {
  email?: string,
  password?: string,
  fullName?: string
}

export type ErrorResponse = {
  exception: string | ZodException | undefined
}
