import { z } from 'zod';
import { TFunction } from 'i18next';


export const loginSchema = (t: TFunction) => z.object({
    emailSignIn: z
        .string()
        .min(1, t('ERROR.REQUIRED_EMAIL'))
        .email(t('ERROR.INVALID_EMAIL')),

    password: z
        .string()
        .min(1, t('ERROR.REQUIRED_PASSWORD'))
        .min(6, t('ERROR.MINLENGTH_PASSWORD'))
        .max(32, t('ERROR.MAXLENGTH_PASSWORD')),

    remember: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;