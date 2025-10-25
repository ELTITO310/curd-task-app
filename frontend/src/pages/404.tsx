import NotFoundSvg from '../assets/404.svg'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

const NotFound = () => {
    return (
        <section className="flex flex-col items-center justify-center h-screen">
            <img src={NotFoundSvg} alt="" className='w-1/5' />
            <h1 className='font-henny-penny font-bold text-4xl mt-10 mb-2'>404</h1>
            <p className='text-gray-500 mb-5'>Page not found</p>
            <Link to="/">
                <Button>
                    Go back to home
                </Button>            
            </Link>
        </section>

    )
}

export default NotFound;