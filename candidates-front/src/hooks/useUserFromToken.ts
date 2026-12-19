import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  name: string;
  surname: string;
  email: string;
  exp?: number;
};

export function useUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) return null;

    return {
      name: decoded.name,
      surname: decoded.surname,
      email: decoded.email,
    };
  } catch {
    return null;
  }
}
