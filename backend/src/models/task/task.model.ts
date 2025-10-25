import {Schema, model} from 'mongoose'
import {ITask} from './task.types'

const taskSchema = new Schema<ITask>({
    title: String,
    content: String,
    createdAt: Date,
    updatedAt: Date,
    user: { type: Schema.Types.ObjectId, ref: 'User' }
}, {
    timestamps: true,
})

export default model<ITask>('Task', taskSchema)