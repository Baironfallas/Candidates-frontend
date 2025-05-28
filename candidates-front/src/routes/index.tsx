import { createRootRoute, createRoute } from "@tanstack/react-router";

import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";
import MainLayout from "../components/layout/MainLayout";

import JobApplicationsPage from "../page/JobApplicationsPage/JobApplicationsPage";
import ProfilePage from "../page/profile/ProfilePage";
import JobsPage from "../page/job/JobsPage";

export const rootRoute = createRootRoute();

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
