import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {redirect} from "react-router";
import {AUTH_API_URL} from "@/modules/auth/constants/auth-api-url.const.ts";
import {authService} from "@/modules/auth/services/auth.service.ts";

export async function authLoader() {
    const token = useAuthStore.getState().token;

    if (!token) {
        try {
            const {user, accessToken} = await authService.getMeInfo();

            useAuthStore.getState().setAuth(user, accessToken);
        } catch (_error) {
            console.error(_error);
            throw redirect(`${AUTH_API_URL.SIGN_IN}`);
        }
    }

    return null;
}
