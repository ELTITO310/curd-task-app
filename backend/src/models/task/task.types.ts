import {Types} from 'mongoose'

export interface ITask {
    id: string;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
    user: Types.ObjectId;
}