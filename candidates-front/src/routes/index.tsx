import { Route, RootRoute } from "@tanstack/react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";

// 1. Ruta raíz
const rootRoute = new RootRoute();

// 2. Rutas públicas
const loginRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginForm,
});

const registerRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterForm,
});

export const routeTree = rootRoute.addChildren([loginRoute, registerRoute]);
