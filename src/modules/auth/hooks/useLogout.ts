import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {useMutation} from "@tanstack/react-query";
import {AUTH_REQUEST_KEYS} from "@/modules/auth/constants/auth-request-keys.const.ts";
import {authService} from "@/modules/auth/services/auth.service.ts";
import {useNavigate} from "react-router";

export function useLogout() {
    const navigate = useNavigate();
    const clearAuth = useAuthStore((state) => state.clearAuth);

    return useMutation({
        mutationKey: [AUTH_REQUEST_KEYS.LOGOUT],
        mutationFn: authService.logout,
        onSuccess: () => {
            clearAuth();
            navigate('/');
        }
    })
}
