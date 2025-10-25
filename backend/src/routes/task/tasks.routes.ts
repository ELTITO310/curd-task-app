import { FastifyInstance } from "fastify";
import { taskBody, updateTaskBody, taskParams } from './task.schema'
import { createTask, updateTask, deleteTask, getTasks, getTaskById } from "./tasks.controller";

async function routes(fastify: FastifyInstance, options: Object) {
    fastify.addHook('preHandler', fastify.auth([fastify.verifyJWT]))

    fastify.get('/tasks', getTasks)
    
    fastify.post('/task', {
        schema: {
            body: taskBody
        }
    }, createTask)

    fastify.get('/task/:id', {
        schema: {
            params: taskParams
        }
    }, getTaskById)

    fastify.put('/task/:id', {
        schema: {
            body: updateTaskBody,
            params: taskParams
        }
    }, updateTask)

    fastify.delete('/task/:id', {
        schema: {
            params: taskParams
        }
    }, deleteTask)
}

export default routes;