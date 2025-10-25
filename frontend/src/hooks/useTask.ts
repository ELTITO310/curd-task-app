import { useState, useEffect } from "react";
import { getTasks as getTasksApi, createTask as createTaskApi, updateTask as updateTaskApi, deleteTask as deleteTaskApi } from '../lib/api'
import { AxiosError } from "axios";
import { useTaskStore } from "../store/taskStore";


export const useTask = () => {

    const tasks = useTaskStore(state => state.tasks)
    const setTasks = useTaskStore(state => state.setTasks)
    const addTaskStore = useTaskStore(state => state.addTask)
    const removeTaskStore = useTaskStore(state => state.removeTask)
    const updateTaskStore = useTaskStore(state => state.updateTask)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const getTasks = async () => {
        setIsLoading(true)
        try {
            const response = await getTasksApi()
            console.log(response)
            setTasks(response.tasks)
            return true;
        } catch (error: any) {
            if (error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getTasks()
    }, [])

    const createTask = async (title: string, content: string) => {
        setIsLoading(true)
        try {
            const response = await createTaskApi(title, content)
            addTaskStore({
                id: response.id,
                title: response.title,
                content: response.content,
                createdAt: response.createdAt,
                updatedAt: response.updatedAt
            })
            return response
        } catch (error: any) {
            if (error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const updateTask = async (id: string, title: string, content: string) => {
        setIsLoading(true)
        try {
            const response = await updateTaskApi(id, title, content)
            updateTaskStore({
                id: response.id,
                title: response.title,
                content: response.content,
                createdAt: response.createdAt,
                updatedAt: response.updatedAt
            })
            return response;
        } catch (error: any) {
            if (error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const deleteTask = async (id: string) => {
        setIsLoading(true)
        try {
            const response = await deleteTaskApi(id)
            removeTaskStore(id)
            return response
        } catch (error: any) {
            if (error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const getTaskInfo = (id: string) => {
        const task = tasks.find(task => task.id === id)
        return task
    }

    return {
        isLoading,
        error,
        tasks,
        getTasks,
        createTask,
        updateTask,
        deleteTask,
        getTaskInfo
    }
}