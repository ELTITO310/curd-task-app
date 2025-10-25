import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import Button from "./Button";
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { toast } from 'react-toastify'
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const UserMenu = () => {


    const { logoutUser, isLoading } = useAuth()
    const user = useAuthStore((state) => state.user)
    if(!user) {
        return null
    }

    const [open, setOpen] = useState(false)

    const signOut = useAuthStore((state) => state.signOut)

    const logOutHandler = async () => {
        try {
            await logoutUser()
            signOut()
            setOpen(false)
            toast.success("Logged out successfully")
        } catch (error: any) {
            console.log(error)
            toast.error(error.message)
        }
    }

  return (
    <div className="relative">
        <Button className="flex flex-row justify-center items-center p-2 px-4" onClick={() => setOpen(!open)}>Account { open ? <ChevronUpIcon /> : <ChevronDownIcon />}</Button>
        {open && (
            <div className="absolute top-12 right-1/2 left-1/2 -translate-x-1/2 w-56 bg-white p-4 rounded-lg shadow-lg">
                <Link to="/user"><Button className="w-full" variant="secondary">Profile</Button></Link>
                <Link to="/tasks"><Button className="w-full mt-3" variant="secondary">Tasks</Button></Link>
                <Button variant="destructive" onClick={logOutHandler} className="w-full mt-3 text-white" disabled={isLoading}>LogOut</Button>
            </div>
        )}
    </div>
  )
}

export default UserMenu