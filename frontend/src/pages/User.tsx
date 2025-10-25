import AvatarSvg from '../assets/avatar.svg'
import { useAuthStore } from '../store/authStore'


const User = () => {
    const user = useAuthStore((state) => state.user)
    if(!user) {
        return (
            <div>
                <h1>User</h1>
                <p>No user found</p>
            </div>
        )
    }
    return (
        <section className='flex flex-col items-center justify-center h-screen container mx-auto'>
            <img src={AvatarSvg} alt="Avatar" className='w-64 mb-2' />
            <h1 className='font-henny-penny font-bold text-5xl mt-4 mb-4'>{user.name}</h1>
            <p className='text-gray-500 mb-2'>Email: {user.email}</p>
            <p className='text-gray-500 mb-2'>ID: {user.id}</p>
            <p className='text-gray-500 mb-2'>Tasks: {user.tasks.length}</p>
        </section>
    )
}

export default User;