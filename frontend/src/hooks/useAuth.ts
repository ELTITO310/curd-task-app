import { useState } from "react";
import { logIn, signUp, logOut } from "../lib/api";
import { useAuthStore } from "../store/authStore";
import { AxiosError } from "axios";

export const useAuth = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const signIn = useAuthStore(state => state.signIn)
    const signOut = useAuthStore(state => state.signOut)

    const loginUser = async (email: string, password: string) => {
        setIsLoading(true)
        try {
            const response = await logIn(email, password)
            signIn(response.user)
            return response;
        } catch (error: any) {
            if(error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const registerUser = async (name: string, email: string, password: string) => {
        setIsLoading(true)
        try {
            const response = await signUp(name, email, password)
            signIn(response.user)
        } catch (error: any) {
            if(error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const logoutUser = async () => {
        setIsLoading(true)
        try {
            await logOut()
            signOut()
            return true
        } catch (error: any) {
            if(error instanceof AxiosError) {
                setError(error.response?.data.message)
                throw error.response?.data
            }
            setError(error.message)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    return {
        isLoading,
        error,
        loginUser,
        registerUser,
        logoutUser
    }
}