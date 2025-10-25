import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Home from './pages/Home';
import Header from './components/Header';
import LogIn from './pages/LogIn';
import SignUp from './pages/SignUp';
import User from './pages/User';
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/404';
import List from './pages/Tasks/List';
import Create from './pages/Tasks/Create';
import Edit from './pages/Tasks/Edit';
import Content from './pages/Tasks/Content';

const App = () => {
  return (
    <main className='bg-orange-100 min-h-screen'>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<LogIn />} />
          <Route path='/signup' element={<SignUp />} />
          <Route element={<ProtectedRoute />}>
            <Route path='/user' element={<User />} />
            <Route path='/tasks' element={<List />} />
            <Route path='/task/:id' element={<Content />} />
            <Route path='/tasks/create' element={<Create />} />
            <Route path='/tasks/:id' element={<Edit />} />
          </Route>
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position='bottom-right'
        autoClose={5000}
        theme='colored' />
    </main>
  )
}

export default App;