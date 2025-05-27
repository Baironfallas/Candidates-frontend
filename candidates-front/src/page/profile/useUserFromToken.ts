import { jwtDecode } from "jwt-decode"; 

type DecodedToken = {
  userId: string; 
  name: string;
  surname: string;
  email: string;
};

export function useUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return {
      userId: Number(decoded.userId),
      name: decoded.name,
      surname: decoded.surname,
      email: decoded.email,
    };
  } catch {
    return null;
  }
}


