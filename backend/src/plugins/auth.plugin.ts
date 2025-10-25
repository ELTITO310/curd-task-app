import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'
import jwt from '@fastify/jwt'
import cookie from '@fastify/cookie'
import auth, { FastifyAuthFunction } from '@fastify/auth'
import { IUser } from '../models/user/user.types'

declare module '@fastify/jwt' {
    interface FastifyJWT {
        user: Omit<IUser, 'password'>
    }
}

declare module 'fastify' {
    interface FastifyInstance {
        verifyJWT: FastifyAuthFunction
    }
}

export default fp(async (fastify: FastifyInstance, options: Object) => {
    fastify.register(auth)
    fastify.register(cookie, {
        secret: fastify.env.SECRET_COOKIE,
    })
    fastify.register(jwt, {
        secret: fastify.env.SECRET_JWT,
        cookie: {
            cookieName: 'token',
            signed: false,
        },
        sign: {
            expiresIn: '1d'
        }
    })

    fastify.decorate('verifyJWT', async function (req: FastifyRequest, rep: FastifyReply) {
        try {
            await req.jwtVerify({onlyCookie: true})
            const user = await this.db.UserModel.findById(req.user.id)
            console.log(user)
            if (!user) {
                return rep.notFound("User not found")
            }
            req.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                tasks: user.tasks
            }
        } catch (error) {
            fastify.log.error(error)
            return rep.unauthorized("Unauthorized")
        }
    })

})