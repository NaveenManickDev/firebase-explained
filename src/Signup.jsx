import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import auth from './config'
import { useNavigate } from 'react-router-dom'

const Signup = () => {

    const [user, setUser] = useState()
    const [password, setPassword] = useState()

    const navigate = useNavigate()

    function signupUser() {
        createUserWithEmailAndPassword(auth, user, password).then(() => {
            console.log("User created successfully")
            navigate("/login")
        })
    }
    return (
        <div>
            <h1>Signup</h1>
            <input type="text" placeholder='username' onChange={(e) => setUser(e.target.value)} />
            <input type="text" placeholder='password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={signupUser}>Submit</button>
        </div>
    )
}

export default Signup