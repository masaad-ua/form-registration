// src/shared/api/endpoints.ts

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        REFRESH: '/auth/refresh',
        ME: '/me',
        UPDATE_SECURITY: '/me/security',
    },
} as const;