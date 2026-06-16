import { createAsyncThunk } from '@reduxjs/toolkit';
import {
    LoginRequest,
    RefreshResponse,
    UserPrivate,
} from './types/types';
import {httpClient} from "../../../shared/api/httpClient";
import {authApi} from "../api/authApi";
import {RegisterPayload} from "./types/registerTypes.";

const APP_VERSION = import.meta.env.VITE_APP_VERSION;

export const register = createAsyncThunk(
    'auth/register',
    async (payload: RegisterPayload & { photo?: File | null }, { rejectWithValue }) => {
        try {
            const response = await authApi.register(payload);

            return {
                user: response.user,
                accessToken: response.access_token,
            };
        } catch (error) {
            return rejectWithValue(
                error instanceof Error ? error.message : 'Registration failed',
            );
        }
    },
);