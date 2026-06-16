// src/features/auth/model/registerSelectors.ts

import { RootState } from '@/app/store/store';

export const selectSignUpStep1 = (state: RootState) => state.register.step1;