import fp from 'fastify-plugin'
import mongoose from 'mongoose'
import UserModel from '../models/user/user.model'
import TaskModel from '../models/task/task.model'

declare module 'fastify' {
    interface FastifyInstance {
        db: {
            UserModel: typeof UserModel,
            TaskModel: typeof TaskModel
        }
    }
}

export default fp(async (fastify) => {
    await mongoose.connect(fastify.env.MONGO_URL, {
        user: fastify.env.MONGO_DB_USER,
        pass: fastify.env.MONGO_DB_PASSWORD,
        dbName: fastify.env.MONGO_DB_NAME
    })

    const models = {
        UserModel,
        TaskModel
    }

    fastify.decorate('db', models)

    mongoose.connection.on('error', (error) => {
        fastify.log.error(error)
    })

    mongoose.connection.on('disconnected', () => {
        fastify.log.info('Disconnected from MongoDB')
    })

    fastify.log.info('Connected to MongoDB')
})