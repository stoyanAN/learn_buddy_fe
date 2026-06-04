import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {redirect} from "react-router";
import {AUTH_API} from "@/shared/constants/auth-api.const.ts";

export async function authLoader() {
    const token = useAuthStore.getState().token;

    if (!token) {
        throw redirect(`/${AUTH_API.SIGN_IN}`);
    }

    return null;
}
