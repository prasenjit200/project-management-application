
import SignUp from "./pages/auth/Signup"
import SignIn from "./pages/auth/Signin"
import { BrowserRouter , Routes , Route } from "react-router-dom"
import Dashboard from "./pages/dashboard"
import Group from "./pages/Group"

export default function App(){
  return (
    <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUp/>}/>
        <Route path="/signin"element={<SignIn/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/group" element={<Group/>}/>
      </Routes>
    </BrowserRouter>
    </div>
  )
}