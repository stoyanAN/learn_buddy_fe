import {redirect} from "react-router"
import {AUTH_PATHS} from "@/pages/auth/paths.ts";
import {authService} from "@/modules/auth/services/auth.service.ts";

export async function resetPasswordLoader({request}: { request: Request }) {
    const url = new URL(request.url)
    console.log(url, ' loader url ');
    const token = url.searchParams.get('token')

    // no token in URL at all
    if (!token) {
        throw redirect(`../${AUTH_PATHS.FORGOT_PASSWORD}`)
    }

    try {
        return await authService.verifyResetToken(token);
    } catch {
        // token invalid or expired — redirect to expired state
        throw redirect(AUTH_PATHS.EXPIRED_PASSWORD_RESET_TOKEN)
    }
}
