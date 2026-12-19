export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type RegisterRequest = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

export type UserResponse = {
  userId: number;
  name: string;
  surname: string;
  email: string;
  roleName: string;
};
