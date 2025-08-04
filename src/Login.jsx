import React, { useEffect, useState } from 'react'
import auth from './config'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const [user, setUser] = useState()
    const [password, setPassword] = useState()

    const navigate = useNavigate()

    useEffect(() => {
        auth.onAuthStateChanged(function (user) {
            if (user) {
                console.log("User logged in");
                navigate("/home")
            }
            else {
                console.log("logged out");

            }
        })
    }, [])

    function loginUser() {
        signInWithEmailAndPassword(auth, user, password).then(() => {
            console.log("User logged in successfully...!");
            navigate("/home")
        }).catch(() => {
            console.log("Login Faild");

        })
    }
    1
    return (
        <div>
            <h1>Login</h1>
            <input type="text" placeholder='username' onChange={(e) => setUser(e.target.value)} />
            <input type="text" placeholder='password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={loginUser}>Submit</button>
        </div>
    )
}

export default Login