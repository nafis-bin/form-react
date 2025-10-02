import { z } from 'zod';

export const SigninFormSchema = z.object({
    name: z.string().min(1, 'write your fucking name!!!'),
    username: z.string().min(1, 'username brother???'),
    password: z
        .string()
        .min(8, 'more brother!!!')
        .max(12, 'too much bro'),
    authCode: z
        .string()
        .regex(/^\d{4}$/, '4 digit please!!!'),
});

export type SigninFormInputs = z.infer<typeof SigninFormSchema>;