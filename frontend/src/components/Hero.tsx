import todo from "../assets/todo.svg"
import Button from "./Button"
import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section className='flex justify-center items-center flex-row gap-24 h-screen pt-[75px] px-10 relative container mx-auto'>
      <img src={todo} className="w-1/6" alt="" />
      <div className="flex flex-col gap-5 max-w-1/2">
        <h1 className="text-7xl font-henny-penny font-black">TaskAdventure</h1>
        <p className="text-lg font-happy-monkey font-light">TaskAdventure is a simple task management app that allows you to create, read, update, and delete tasks.</p>
        <div className="flex gap-5">
            <Link to="/login">
              <Button className="px-4 py-3.5">
                Get Started
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" className="px-4 py-3">
                Learn More
              </Button>
            </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero