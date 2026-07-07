import {createBrowserRouter} from "react-router";
import LandingPage from "@/modules/landing-page/components/LandingPage.tsx";
import AuthLayout from "@/modules/auth/components/AuthLayout.tsx";
import {authRoutes} from "@/pages/auth/auth.routes.ts";
import {MAIN_PATHS} from "@/shared/constants/main-paths.const.ts";
import PageNotFound from "@/shared/components/errors/PageNotFound.tsx";
import DashboardLayout from "@/modules/dashboard/components/DashboardLayout.tsx";
import {dashboardRoutes} from "@/pages/dashboard/dashboard.routes.ts";
import {authLoader} from "@/shared/loaders/auth.loader.ts";
import {loggedInUserLoader} from "@/shared/loaders/logged-in-user.loader.ts";

export const rootRouter = createBrowserRouter([
    {
        index: true,
        Component: LandingPage,
        loader: loggedInUserLoader
    },
    {
        path: MAIN_PATHS.AUTH,
        Component: AuthLayout,
        loader: loggedInUserLoader,
        children: [
            ...authRoutes
        ]
    },
    {
        path: MAIN_PATHS.DASHBOARD,
        Component: DashboardLayout,
        loader: authLoader,
        children: [
            ...dashboardRoutes
        ]
    },
    {path: '*', Component: PageNotFound}
]);
