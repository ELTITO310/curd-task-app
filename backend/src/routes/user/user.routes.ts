import { FastifyInstance } from "fastify";
import { signIn, signUp, getUser, signOut } from "./user.controller";
import { bodySchema } from "./user.schema";

export default async function routes(fastify: FastifyInstance, options: Object) {
    fastify.post('/signin', signIn)
    fastify.post('/signup', {
        schema: {
            body: bodySchema
        }
    }, signUp)
    fastify.post('/signout', signOut)
    fastify.get('/user', getUser)
}