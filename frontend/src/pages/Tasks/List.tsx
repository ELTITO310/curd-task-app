import { useTask } from '../../hooks/useTask'
import CardTask from '../../components/CardTask'
import Button from '../../components/Button'
import { Link } from 'react-router-dom'

const List = () => {
  const {tasks} = useTask()
  return (
    <section className="container mx-auto min-h-screen flex flex-col items-center justify-center">
      <h1 className="font-henny-penny font-bold text-4xl mb-5">Tasks List</h1>
      <div className="flex flex-wrap gap-4">
        {tasks.length && tasks.map(task => (
        <CardTask key={task.id} title={task.title} id={task.id} />
      ))}
      </div>
      <Link to="/tasks/create">
        <Button className="w-52 mt-5">Add Task</Button>
      </Link>
    </section>
  )
}

export default List