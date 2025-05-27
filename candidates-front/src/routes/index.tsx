// src/routes/index.ts
import { createRootRoute, createRoute } from "@tanstack/react-router";

import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";
import MainLayout from "../components/layout/MainLayout";

import JobApplicationsPage from "../page/JobApplicationsPage/JobApplicationsPage";
import ProfilePage from "../page/profile/ProfilePage";
import JobsPage from "../page/job/JobsPage";

// 1. Ruta raíz
export const rootRoute = createRootRoute();

// 2. Rutas públicas
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginForm,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterForm,
});

// 3. Ruta padre privada con layout
const privateLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: MainLayout,
});

// 4. Rutas privadas hijas
const profileRoute = createRoute({
  getParentRoute: () => privateLayoutRoute,
  path: "/profile",
  component: ProfilePage,
});

const jobsRoute = createRoute({
  getParentRoute: () => privateLayoutRoute,
  path: "/jobs",
  component: JobsPage,
});

const applicationsRoute = createRoute({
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
