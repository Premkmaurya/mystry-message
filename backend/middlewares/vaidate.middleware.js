import {z} from 'zod';

export const signupSchema = z.object({
    username: z.string()
                .min(3, "Username must be at least 3 characters long")
                .max(20, "Username must be at most 20 characters long"),
    email: z.string()
                .email("Invalid email address"),
    password: z.string()
                .min(6, "Password must be at least 6 characters long"),
});


export const loginSchema = z.object({
    username: z.string()
                .min(3, "Username must be at least 3 characters long")
                .max(20, "Username must be at most 20 characters long")
                .optional(),
    email: z.string()
                .email("Invalid email address")
                .optional(),
    password: z.string()
                .min(6, "Password must be at least 6 characters long")
})
.refine((data) => data.username || data.email, {
    message: "Either username or email is required",
    path: ["username", "email"]
});


export const verifyCodeSchema = z.object({
    code: z.string()
            .length(6, "Verification code must be 6 characters long"),
});

export const messageSchema = z.object({
    content: z.string()
                .min(1, "Message content cannot be empty")
                .max(500, "Message content must be at most 500 characters long"),
});

export const acceptMessageSchema = z.object({
    messageId: z.boolean()
});