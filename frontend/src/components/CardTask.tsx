import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useTask } from '../hooks/useTask'
import {toast} from 'react-toastify'

interface Task {
    title: string
    id: string
}

const CardTask = ({title, id}: Task) => {
    const {deleteTask, getTasks} = useTask()

    const handleDelete = async () => {
        try {
            await deleteTask(id)
            await getTasks()
            toast.success("Task deleted successfully")
        } catch (error) {
            console.log(error)
            toast.error("Task deleted successfully")
        }
    }
    return (
        <div className="bg-white p-4 rounded-xl w-xs flex flex-col gap-4 justify-center items-center">
            <h2 className="text-lg font-semibold">{title}</h2>
            <div className='flex flex-col w-full gap-2'>
                <Link to={`/task/${id}`}>
                    <Button variant='outline' className='w-full'>View</Button>
                </Link>
                <Link to={`/tasks/${id}`}>
                    <Button variant='secondary' className='w-full'>Edit</Button>
                </Link>
                <Button variant='destructive' className='w-full' onClick={handleDelete}>Delete</Button>       
            </div>
        </div>
    )
}

export default CardTask;