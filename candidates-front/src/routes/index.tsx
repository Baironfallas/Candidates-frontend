// src/routes/index.ts
import { Route, RootRoute } from "@tanstack/react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";
import MainLayout from "../components/layout/MainLayout";

import JobApplicationsPage from "../page/JobApplicationsPage/JobApplicationsPage";
import ProfilePage from "../page/profile/ProfilePage";
import JobsPage from "../page/job/JobsPage";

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

// 3. Ruta padre privada con layout
const privateLayoutRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: MainLayout, // 🔒 Ya incluye protección
});

// 4. Rutas privadas hijas
const profileRoute = new Route({
  getParentRoute: () => privateLayoutRoute,
  path: "/profile",
  component: ProfilePage,
});

const jobsRoute = new Route({
  getParentRoute: () => privateLayoutRoute,
  path: "/jobs",
  component: JobsPage,
});

const applicationsRoute = new Route({
  getParentRoute: () => privateLayoutRoute,
  path: "/applications",
  component: JobApplicationsPage,
});

// 5. Exportar árbol de rutas
export const routeTree = rootRoute.addChildren([
  loginRoute,
  registerRoute,
  privateLayoutRoute.addChildren([profileRoute, jobsRoute, applicationsRoute]),
]);
