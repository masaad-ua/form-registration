import {
    LoginRequest,
    RefreshResponse,
    ServerLoginResponse,
} from '../model/types/types';
import {RegisterPayload} from "../model/types/registerTypes.";
import {httpClient} from "../../../shared/api/httpClient";
import {API_ENDPOINTS} from "../../../shared/api/endpoints";

export const authApi = {
    login: async (
        body: LoginRequest,
    ): Promise<ServerLoginResponse> => {
        return httpClient.post<ServerLoginResponse>(
            API_ENDPOINTS.AUTH.LOGIN,
            body,
            {
                auth: false,
            },
        );
    },

    refresh: async (
        refreshToken: string,
    ): Promise<RefreshResponse> => {
        return httpClient.post<RefreshResponse>(
            API_ENDPOINTS.AUTH.REFRESH,
            {
                refreshToken,
            },
            {
                auth: false,
            },
        );
    },

    me: async () => {
        return httpClient.get(API_ENDPOINTS.AUTH.ME);
    },

    register: async (
        payload: RegisterPayload & { photo?: File | null },
    ): Promise<ServerLoginResponse> => {
        const { photo, ...body } = payload;

        return httpClient.post<ServerLoginResponse>(
            API_ENDPOINTS.AUTH.REGISTER,
            body,
            { auth: false },
        );
    },
};