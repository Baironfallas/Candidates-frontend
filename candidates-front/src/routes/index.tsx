import { createRootRoute, createRoute, redirect } from "@tanstack/react-router";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import MainLayout from "../components/layout/MainLayout";

import JobApplicationsPage from "../pages/JobApplicationsPage";
import ProfilePage from "../pages/ProfilePage";
import JobsPage from "../pages/JobsPage";
import AdminPage from "../pages/AdminPage";
import { getCurrentUser } from "../services/authService";

const redirectIfLoggedIn = () => {
  if (getCurrentUser()) throw redirect({ to: "/app/profile" });
};

export const rootRoute = createRootRoute();

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: redirectIfLoggedIn,
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  beforeLoad: redirectIfLoggedIn,
  component: RegisterPage,
});

const privateLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  beforeLoad: () => {
    if (!getCurrentUser()) throw redirect({ to: "/" });
  },
  component: MainLayout,
});

const appIndexRoute = createRoute({
  getParentRoute: () => privateLayoutRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/app/profile" });
  },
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

// Hiding the admin UI is only for UX; the API enforces the Admin role on every admin endpoint.
const adminRoute = createRoute({
  getParentRoute: () => privateLayoutRoute,
  path: "/admin",
  beforeLoad: () => {
    if (!getCurrentUser()?.isAdmin) throw redirect({ to: "/app/profile" });
  },
  component: AdminPage,
});

export const routeTree = rootRoute.addChildren([
  loginRoute,
  registerRoute,
  privateLayoutRoute.addChildren([
    appIndexRoute,
    profileRoute,
    jobsRoute,
    applicationsRoute,
    adminRoute,
  ]),
]);
