import { Link } from 'react-router-dom'
import {toast} from 'react-toastify'
import LoginSvg from '../assets/login.svg'
import Button from '../components/Button'
import Input from '../components/Form/Input'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),
})

type Inputs = z.infer<typeof loginSchema>

const LogIn = () => {

  const navigate = useNavigate()
  const { loginUser, isLoading } = useAuth()

  const { control, handleSubmit, watch } = useForm<Inputs>({
    resolver: zodResolver(loginSchema)
  })
  const onSubmit: SubmitHandler<Inputs> = async ({email, password}) => {
    try {
      await loginUser(email, password)
      toast.success("Logged in successfully")
      navigate("/user")
    } catch (error: any) {
      console.log(error)
      toast.error(error.message)
    }
  }

  console.log(watch("email"))

  return (
    <section className="flex flex-row items-center justify-center h-screen container mx-auto">
      <img src={LoginSvg} className='md:w-1/3 hidden md:block' alt="" />
      <div className='max-w-xl min-w-lg'>
        <h1 className='font-henny-penny font-bold text-4xl mb-2'>Log In</h1>
        <p className='text-gray-500 mb-5'>
          Log In in your account to start creating tasks
        </p>
        <form className="flex flex-col gap-4 bg-white p-8 rounded-xl" onSubmit={handleSubmit(onSubmit)}>
          <Input control={control} name="email" label="Email" />
          <Input control={control} name="password" label="Password" />
          <Button type="submit" className='py-3' disabled={isLoading}>Log In</Button>
          <p className='text-center text-sm text-gray-500'>
            Don't have an account? <Link to="/signup" className='text-blue-500'>Sign Up</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default LogIn