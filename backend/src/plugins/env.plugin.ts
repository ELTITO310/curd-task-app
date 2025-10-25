import fp from 'fastify-plugin'
import { env, type Env } from '../lib/env'

declare module 'fastify' {
    interface FastifyInstance {
        env: Env
    }
}

export default fp(async (fastify) => {
    try {
        fastify.decorate('env', env)
    } catch (error) {
        fastify.log.error(error)
        throw error
    }
})
