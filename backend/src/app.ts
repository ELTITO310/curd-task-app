import Fastify from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod'
import envPlugin from './plugins/env.plugin'
import dbPlugin from './plugins/db.plugin'
import userRoutes from './routes/user/user.routes'
import taskRoutes from './routes/task/tasks.routes'
import authPlugin from './plugins/auth.plugin'
import sensible from '@fastify/sensible'
import cors from '@fastify/cors'

const app = Fastify({
    logger: true,
})

app.withTypeProvider<ZodTypeProvider>()
app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

// Plugins
// app.register(errorsPlugin)
app.register(sensible)
app.register(envPlugin)
app.register(dbPlugin)
app.register(cors, {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
})
app.register(authPlugin)

// Routes
app.register(userRoutes)
app.register(taskRoutes)

export default app;