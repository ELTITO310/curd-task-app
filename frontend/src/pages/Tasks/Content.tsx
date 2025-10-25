import { useParams } from "react-router-dom"
import { useTask } from "../../hooks/useTask"
import MarkdownPreview from '@uiw/react-markdown-preview';

const Content = () => {
    const {id} = useParams()
    const {getTaskInfo} = useTask()
    const task = getTaskInfo(id!)
    if(!task) return <div>Task not found</div>
    return (
        <section className='flex flex-col items-center justify-center h-screen container mx-auto'>
            <h1 className='font-henny-penny font-bold text-5xl mt-4 mb-4'>{task.title}</h1>
                <MarkdownPreview source={task.content} style={{
                    padding: '20px',
                    borderRadius: '10px',
                    border: '1px solid #ccc'
                }} />
        </section>
    )
}

export default Content
