import {z} from 'zod'

export const taskBody = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters long'),
    content: z.string().min(3, 'Content must be at least 3 characters long'),
})

export type TaskBody = z.infer<typeof taskBody>

export const updateTaskBody = z.optional(taskBody)

export const taskParams = z.object({
    id: z.string().length(24, 'Invalid task ID'),
})

export type TaskParams = z.infer<typeof taskParams>