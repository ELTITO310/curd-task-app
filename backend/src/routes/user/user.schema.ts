import { z } from 'zod'

const bodySchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(8).max(32).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,32}$/, {
        message: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    })
})

type BodySchema = z.infer<typeof bodySchema>

export { bodySchema, BodySchema }