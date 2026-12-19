import { createRootRoute, createRoute } from "@tanstack/react-router";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import MainLayout from "../components/layout/MainLayout";

import JobApplicationsPage from "../pages/JobApplicationsPage";
import ProfilePage from "../pages/ProfilePage";
import JobsPage from "../pages/JobsPage";

export const rootRoute = createRootRoute();

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterPage,
});

const privateLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: MainLayout,
});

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

export const routeTree = rootRoute.addChildren([
  loginRoute,
  registerRoute,
  privateLayoutRoute.addChildren([profileRoute, jobsRoute, applicationsRoute]),
]);
