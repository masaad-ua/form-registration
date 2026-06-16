// src/features/auth/model/registerSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SignUpStep1Values } from './registerSchemas';

interface RegisterState {
    step1: SignUpStep1Values | null;
}

const initialState: RegisterState = {
    step1: null,
};

const registerSlice = createSlice({
    name: 'register',
    initialState,
    reducers: {
        saveSignUpStep1: (state, action: PayloadAction<SignUpStep1Values>) => {
            state.step1 = action.payload;
        },

        clearRegisterDraft: (state) => {
            state.step1 = null;
        },
    },
});

export const { saveSignUpStep1, clearRegisterDraft } = registerSlice.actions;
export const registerReducer = registerSlice.reducer;