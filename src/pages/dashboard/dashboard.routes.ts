import {type RouteObject} from "react-router";
import {DASHBOARD_NAVIGATION_PATHS} from "@/pages/dashboard/paths.ts";

export const dashboardRoutes: RouteObject[] = [
    {
        path: DASHBOARD_NAVIGATION_PATHS.LIBRARY,
        lazy: {
            Component: async () => (await import('@/modules/library/components/LibraryLayout')).default
        }
    },
];
