import { jwtDecode } from "jwt-decode"; // ✅ Correcto


type DecodedToken = {
  userId: string; // <- debe ser string porque así viene del JWT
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
      userId: Number(decoded.userId), // 🔧 conversión correcta aquí
      name: decoded.name,
      surname: decoded.surname,
      email: decoded.email,
    };
  } catch {
    return null;
  }
}


