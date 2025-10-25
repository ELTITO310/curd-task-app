import SignUpSvg from '../assets/signup.svg'
import Input from '../components/Form/Input'
import Button from '../components/Button'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from './LogIn'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../hooks/useAuth'

const signUpSchema = z.object({
  ...loginSchema.shape,
  name: z.string().min(3),
})

type SignUpInputs = z.infer<typeof signUpSchema>

const SignUp = () => {

  const navigate = useNavigate()
  const { registerUser, isLoading } = useAuth()

  const { control, handleSubmit } = useForm<SignUpInputs>({
    resolver: zodResolver(signUpSchema)
  })

  const onSubmit: SubmitHandler<SignUpInputs> = async ({name, email, password}) => {
    try {
      await registerUser(name, email, password)
      toast.success("User registered successfully")
      navigate("/user")
    } catch (error: any) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <section className="flex flex-row items-center justify-center h-screen container mx-auto gap-10">
      <img src={SignUpSvg} alt="" className='md:w-1/4 hidden md:block' />
      <div className='max-w-xl min-w-lg'>
        <h1 className='font-henny-penny font-bold text-4xl mb-2'>Sign Up</h1>
        <p className='text-gray-500 mb-5'>Sign Up in your account to start creating tasks</p>
        <form className="flex flex-col gap-4 bg-white p-8 rounded-xl" onSubmit={handleSubmit(onSubmit)}>
          <Input control={control} name="name" label="Name" />
          <Input control={control} name="email" label="Email" />
          <Input control={control} name="password" label="Password" />
          <Button type="submit" className='py-3' disabled={isLoading}>Sign Up</Button>
        </form>
      </div>
    </section>
  )
}

export default SignUp