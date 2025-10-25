import { model, Schema, Types } from "mongoose";
import bcrypt from 'bcrypt'
import { IUser, IUserMethods, UserModel } from "./user.types";

const userSchema = new Schema<IUser, UserModel, IUserMethods>({
    name: String,
    email: { type: String, unique: true },
    password: String,
    tasks: [{ type: Types.ObjectId, ref: 'Task' }]
}, {
    methods: {
        async getTasks() {
            return this.tasks
        },
        async comparePassword(password: string) {
            return await bcrypt.compare(password, this.password)
        }
    },
    statics: {
        async createUser(name: string, email: string, password: string) {
            try {
                const hashedPassword = await bcrypt.hash(password, 10)
                const user = new this({
                    name,
                    email,
                    password: hashedPassword
                })
                return await user.save()
            } catch(err) {
                if((err as any).code === 11000) {
                    const duplicateError = new Error("User with this email already exists");
                    (duplicateError as any).statusCode = 409;
                    throw duplicateError;
                }
                throw err;
            }
        },
        async findByEmail(email: string) {
            const user = await this.findOne({email})
            return user
        }
    }
})

export default model<IUser, UserModel>('User', userSchema)
