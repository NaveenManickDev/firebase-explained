import React from 'react'
import auth from './config'
import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

    function logoutUser() {
        signOut(auth).then(() => {
            navigate("/login")
        })
    }

    return (
        <div>Home
            <button onClick={logoutUser}>Logout</button>
        </div>
    )
}

export default Home