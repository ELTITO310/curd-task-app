import MDEditor from '@uiw/react-md-editor';
import Input from '../../components/Form/Input';
import Button from '../../components/Button';
import {useForm, type SubmitHandler, Controller } from 'react-hook-form'
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import {useNavigate, useParams} from 'react-router-dom'
import {useTask} from '../../hooks/useTask'
import {toast} from 'react-toastify'

export const taskSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters long'),
    content: z.string().min(3, 'Description must be at least 3 characters long'),
})

const Edit = () => {
    const navigate = useNavigate()
    const {updateTask, isLoading, tasks} = useTask()
    const {id} = useParams()
    if(!id && !tasks.find(task => task.id === id)) return <div>Task not found</div>
    const task = tasks.find(task => task.id === id)
    const {control, handleSubmit, formState: {errors}, watch} = useForm<z.infer<typeof taskSchema>>({
        resolver: zodResolver(taskSchema),
        defaultValues: {
            title: task?.title,
            content: task?.content
        }
    })

    const onSubmit: SubmitHandler<z.infer<typeof taskSchema>> = async (data) => {
        try {
            await updateTask(id!, data.title, data.content)
            toast.success("Task updated successfully")
            navigate("/tasks")
        } catch (error: any) {
            console.log(error)
            toast.error(error.message)
        }
    }

    console.log(watch("content"))

    return (
        <section className='container mx-auto min-h-screen flex flex-col items-center justify-center px-5'>
            <h1 className='text-5xl font-bold mb-4 font-henny-penny'>Update Task</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4 bg-white p-8 rounded-xl lg:w-w/3 w-full'>
                <Input label='Title' name='title' control={control} />
                <Controller
                control={control}
                name='content'
                render={({field}) => (
                    <>
                        <MDEditor
                        value={field.value}
                        onChange={field.onChange}
                        height={400}
                        />
                        {errors.content && <p className='text-red-500'>{errors.content.message}</p>}
                    </>
                )}
                />
                <Button type="submit" disabled={isLoading}>Update</Button>
            </form>
        </section>
    )
}

export default Edit;