import { FastifyRequest, FastifyReply, RouteGenericInterface } from "fastify";
import { type BodySchema } from "./user.schema";

type Controller<T extends RouteGenericInterface = RouteGenericInterface> = (request: FastifyRequest<T>, reply: FastifyReply) => Promise<any>

const signIn: Controller<{Body: Pick<BodySchema, 'email' | 'password'>}> = async (req, rep) => {
    const {email, password} = req.body
    const user = await req.server.db.UserModel.findByEmail(email)
    if (!user) {
        return rep.notFound("User not found")
    }
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
        return rep.notFound("User not found")
    }
    const jwtToken = req.server.jwt.sign({ id: user.id })

    rep.setCookie('token', jwtToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60 * 24 * 7
    })

    return { 
        message: "User signed in successfully",
        user: {
            name: user.name,
            email: user.email,
            id: user.id,
            tasks: user.tasks
        }
    }
}

const signUp:Controller<{Body: BodySchema}> = async (req, rep) => {
    try {
        const {name, email, password} = req.body;
        const user = await req.server.db.UserModel.createUser(name, email, password)
        const jwtToken = req.server.jwt.sign({ id: user.id })
        rep.setCookie('token', jwtToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        })
        return {
            message: "User signed up successfully",
            user: {
                name: user.name,
                email: user.email,
                id: user.id,
                tasks: user.tasks
            }
        }
    } catch(err) {
        const status = (err as any).statusCode || 500
        if(status === 409) {
            return rep.conflict("User with this email already exists")
        }
        return rep.internalServerError("Internal Server Error")
    }
}

const signOut: Controller = async (req, rep) => {
    rep.clearCookie('token')
    return { message: "User signed out successfully" }
}

const getUser: Controller = async (req, rep) => {
    return req.user;
}

export {
    signIn,
    signUp,
    signOut,
    getUser
}