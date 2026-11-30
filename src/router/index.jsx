
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Home from "../pages/Home"
import Profile from "../pages/profile"
import NotFound from "../pages/notfound"
import AntNavbar from "../assets/image/component/AntNavbar"
import { useState } from "react"
import Login from "../pages/login form"


import RegisterUser from "../pages/RegisterUser"


function AppRouter() {

    const [user, setUser] = useState(true)

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={user ? (<AntNavbar><Home /></AntNavbar>) : <Navigate to={"/login"} />} />
                <Route path="/Login" element={user ? <Navigate to={"/"} /> : <Login />} />
                <Route path="/signup" element={user ? <Navigate to={"/"} /> : <RegisterUser />} />
                <Route path="/profile" element={<AntNavbar><Profile /></AntNavbar>} />
                <Route path="/profile/:username" element={<Profile />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter