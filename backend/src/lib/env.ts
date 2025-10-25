import {z} from "zod";

const envSchema = z.object({
    MONGO_URL: z.url(),
    MONGO_DB_NAME: z.string(),
    MONGO_DB_USER: z.string(),
    MONGO_DB_PASSWORD: z.string(),
    PORT: z.string().refine((port) => parseInt(port) > 0, "PORT must be a number"),
    SECRET_JWT: z.string(),
    SECRET_COOKIE: z.string(),
    CLIENT_URL: z.string()
})

export type Env = z.infer<typeof envSchema>
export const env = envSchema.parse(process.env)