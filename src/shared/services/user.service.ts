import api from "@/shared/services/api.ts";

export const userService = {
    getMeInfo: () => api.get('users/me').then(res => res.data),
};
