export type loginUser =  {
  Email: string
  Password: string
}

export type LoginResponse = {
  token: string;
};

export type RegisterUser = {
  Name: string
  Surname: string
  Email: string
  password: string
}

export type RegisterResponse = {
  message: string;
};

