import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {redirect} from "react-router";
import {MAIN_PATHS} from "@/shared/constants/main-paths.const.ts";

export async function loggedInUserLoader() {
    const token = useAuthStore.getState().token;

    if (token) {
        throw redirect(`../${MAIN_PATHS.DASHBOARD}`);
    }

    return null;
}
