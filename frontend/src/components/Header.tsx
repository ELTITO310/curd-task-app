import logo from "../assets/logo.webp"
import Button from "./Button"
import { NavLink } from "react-router-dom"
import { useAuthStore } from "../store/authStore"
import UserMenu from "./UserMenu"

const Header = () => {
  const user = useAuthStore((state) => state.user)
  return (
    <header className="absolute top-0 left-0 right-0 z-50 rounded-b-2xl border-b-2 border-b-black/5">
      <div className="container mx-auto flex justify-around items-center p-3">
        <div className="flex items-center">
          <NavLink to="/" className="flex items-center cursor-pointer gap-2">
            <img src={logo} className="w-16" alt="" />
            <h1 className="text-2xl font-henny-penny font-black">TaskAdventure</h1>
          </NavLink>
        </div>
        <nav className="font-happy-monkey">
          <ul className="flex gap-5 items-center">
            <li>
              <NavLink to="/about">
                <Button variant="ghost" className="py-2 cursor-pointer">About</Button>
              </NavLink>
            </li>
            {user ? <>
              <UserMenu />
            </> : (
              <>
                <li>
                  <NavLink to="/login">
                    <Button variant="ghost" className="py-2 cursor-pointer">Log In</Button>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/signup">
                    <Button variant="primary" className="cursor-pointer px-5 py-2">Sign Up</Button>
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header