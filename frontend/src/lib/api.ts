import axios from 'axios'
import { env } from './env'

const baseApi = axios.create({
    baseURL: env.VITE_API_URL,
    withCredentials: true,
})

export const logIn = async (email: string, password: string) => {
    try {
        const response = await baseApi.post("/signin", { email, password })
        return response.data
    } catch (error) {
        throw error
    }
}

export const signUp = async (name: string, email: string, password: string) => {
    try {
        const response = await baseApi.post("/signup", { name, email, password })
        return response.data
    } catch (error) {
        throw error
    }
}

export const logOut = async () => {
    try {
        const response = await baseApi.post("/signout")
        return response.data
    } catch (error) {
        throw error
    }
}

export const getUser = async () => {
    try {
        const response = await baseApi.get("/user")
        return response.data
    } catch (error) {
        throw error
    }
}

export const getTasks = async () => {
    try {
        const response = await baseApi.get("/tasks")
        return response.data
    } catch (error) {
        throw error
    }
}

export const createTask = async (title: string, content: string) => {
    try {
        const response = await baseApi.post("/task", { title, content })
        return response.data
    } catch (error) {
        throw error
    }
}

export const updateTask = async (id: string, title: string, content: string) => {
    try {
        const response = await baseApi.put(`/task/${id}`, { title, content })
        return response.data
    } catch (error) {
        throw error
    }
}

export const deleteTask = async (id: string) => {
    try {
        const response = await baseApi.delete(`/task/${id}`)
        return response.data
    } catch (error) {
        throw error
    }
}