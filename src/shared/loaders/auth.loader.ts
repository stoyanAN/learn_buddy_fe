import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {redirect} from "react-router";
import {AUTH_API_URL} from "@/modules/auth/constants/auth-api-url.const.ts";

export async function authLoader() {
    const token = useAuthStore.getState().token;

    if (!token) {
        throw redirect(`${AUTH_API_URL.SIGN_IN}`);
    }

    return null;
}
