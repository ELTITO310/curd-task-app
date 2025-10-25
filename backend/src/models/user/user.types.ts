import {Types, Document, Model} from 'mongoose'

export interface IUser {
    id: string;
    name: string;
    email: string;
    password: string;
    tasks: Types.ObjectId[];
}

export interface IUserMethods {
    getTasks(): Promise<Types.ObjectId[]>
    comparePassword(password: string): Promise<boolean>
}

export type UserDocument = Document<Types.ObjectId, IUserMethods> & IUser & IUserMethods

export interface IUserStatics extends Model<IUser, {}, IUserMethods> {
    createUser(name: string, email: string, password: string): Promise<IUser>,
    findUserByEmail(email: string): Promise<IUser | null>
}

export interface UserModel extends Model<IUser, IUserStatics, IUserMethods> {
    createUser(name: string, email: string, password: string): Promise<UserDocument>,
    findByEmail(email: string): Promise<UserDocument | null>
}