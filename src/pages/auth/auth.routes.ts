import {AUTH_NAVIGATION_PATHS} from "@/pages/auth/paths.ts";
import type {RouteObject} from "react-router";
import {resetPasswordLoader} from "@/modules/auth/loaders/reset-password.loader.ts";

export const authRoutes: RouteObject[] = [
    {
        path: AUTH_NAVIGATION_PATHS.SIGN_IN,
        lazy: {
            Component: async () => (await import('@/modules/auth/components/SignInForm')).default
        }
    },
    {
        path: AUTH_NAVIGATION_PATHS.SIGN_UP,
        lazy: {
            Component: async () => (await import('@/modules/auth/components/SignUpForm')).default
        }
    },
    {
        path: AUTH_NAVIGATION_PATHS.FORGOT_PASSWORD,
        lazy: {
            Component: async () => (await import('@/modules/auth/components/ForgotPasswordLayout.tsx')).default
        }
    },
    {
        path: AUTH_NAVIGATION_PATHS.RESET_PASSWORD,
        children: [
            {
                index: true,
                loader: resetPasswordLoader,
                lazy: {
                    Component: async () => (await import('@/modules/auth/components/ResetPasswordForm.tsx')).default
                }
            },
            {
                path: AUTH_NAVIGATION_PATHS.EXPIRED_PASSWORD_RESET_TOKEN,
                lazy: {
                    Component: async () => (await import('@/modules/auth/components/ExpiredResetPasswordToken.tsx')).default
                }
            },
            {
                path: AUTH_NAVIGATION_PATHS.RESET_PASSWORD_SUCCESS,
                lazy: {
                    Component: async () => (await import('@/modules/auth/components/ResetPasswordSuccess.tsx')).default
                }
            }
        ]
    }
];
