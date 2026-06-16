import { z } from 'zod';

export const signUpStep1Schema = z
    .object({
        name: z
            .string()
            .min(1, 'ERROR.REQUIRED_NAME'),
        lastName: z
            .string()
            .min(1, 'ERROR.REQUIRED_LASTNAME'),
        email: z
            .string()
            .min(1, 'ERROR.REQUIRED_EMAIL')
            .email('ERROR.INVALID_EMAIL'),
        password: z
            .string()
            .min(1, 'ERROR.REQUIRED_PASSWORD')
            .min(6, 'ERROR.MINLENGTH_PASSWORD')
            .max(32, 'ERROR.MAXLENGTH_PASSWORD'),
        repeatPassword: z
            .string()
            .min(1, 'ERROR.REQUIRED_REPEAT_PASSWORD'),
    })
    .refine((data) => data.password === data.repeatPassword, {
        message: 'ERROR.PASSWORDS_NOT_MATCH',
        path: ['repeatPassword'],
    });

export const signUpStep2Schema = z.object({
    aboutMyself: z.string().max(100).optional().default(''),

    role: z
        .enum(['both', 'buyer', 'seller'], {
        message: 'ERROR.REQUIRED_ROLE',
    }),

    phone: z.string().min(1, 'ERROR.REQUIRED_PHONE'),
    street: z.string().optional().default(''),
    apartment: z.string().optional().default(''),
    region: z.string().optional().default(''),
    city: z.string().optional().default(''),
    post: z.string().optional().default(''),
    photo: z.instanceof(File).nullable().optional(),
});

export type SignUpStep1Values = z.infer<typeof signUpStep1Schema>;
export type SignUpStep2Values = z.infer<typeof signUpStep2Schema>;