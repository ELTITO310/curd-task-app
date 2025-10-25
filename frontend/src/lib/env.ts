import {z} from 'zod'

const envSchema = z.object({
    VITE_API_URL: z.url(),
    VITE_API_KEY: z.string().min(1),
})

const envResult = envSchema.safeParse(import.meta.env)

if (!envResult.success) {
    console.log(import.meta.env)
    throw new Error("Invalid environment variables")
}

export const env = envResult.data
