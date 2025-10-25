import { FastifyRequest, FastifyReply, RouteGenericInterface } from "fastify";
import { TaskParams, type TaskBody } from './task.schema'

type Controller<T extends RouteGenericInterface = RouteGenericInterface> = (request: FastifyRequest<T>, reply: FastifyReply) => Promise<any>

const createTask: Controller<{Body: TaskBody}> = async (req, rep) => {
    const {title, content} = req.body
    const task = new req.server.db.TaskModel({
        title,
        content,
        user: req.user.id
    })
    await task.save()
    await req.server.db.UserModel.findByIdAndUpdate(req.user.id, {
        $push: { tasks: task._id }
    })
    
    return {
        message: 'Task created successfully',
        task: {
            title: task.title,
            content: task.content,
            id: task.id,
            user: task.user
        }
    }
}

const getTasks: Controller = async (req, rep) => {
    const tasks = await req.server.db.TaskModel.find({ user: req.user.id })
    return {
        tasks: tasks.map(task => ({
            title: task.title,
            id: task.id,
            content: task.content,
            createdAt: task.createdAt,
            updatedAt: task.updatedAt,
        }))
    }
}

const getTaskById: Controller<{Params: TaskParams}> = async (req, rep) => {
    const {id} = req.params
    const task = await req.server.db.TaskModel.findById(id)
    if(!task) {
        return rep.notFound("Task not found")
    }
    return {
        task: {
            title: task.title,
            content: task.content,
            id: task.id,
            user: task.user
        }
    }
}

const updateTask: Controller<{Params: TaskParams, Body: TaskBody}> = async (req, rep) => {
    const {id} = req.params
    const {title, content} = req.body
    const task = await req.server.db.TaskModel.findById(id)
    if(!task) {
        return rep.notFound("Task not found")
    }
    task.title = title
    task.content = content
    await task.save()
    return {
        message: 'Task updated successfully',
        task: {
            title: task.title,
            content: task.content,
            id: task.id,
            user: task.user
        }
    }
}

const deleteTask: Controller<{Params: TaskParams}> = async (req, rep) => {
    try {
        const {id} = req.params
        console.log(id)
        const task = await req.server.db.TaskModel.findById(id)
        if(!task) {
            return rep.notFound("Task not found")
        }
        if(task.user.toString() !== req.user.id) {
            return rep.unauthorized("Unauthorized")
        }
        await task.deleteOne()
        await req.server.db.UserModel.findByIdAndUpdate(req.user.id, {
            $pull: { tasks: task._id }
        })
        return {
            message: 'Task deleted successfully',
            task: {
                title: task.title,
                content: task.content,
                id: task.id,
                user: task.user
            }
        }
    } catch (err) {
        return rep.internalServerError("Internal Server Error")
    }
}

export {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
}