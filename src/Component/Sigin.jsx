import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShopImage from '../assets/ShopImage.png'
import '../Styles/Sigin.css'

function Sigin() {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()
        // Save to localStorage
        localStorage.setItem('registeredEmail', email)
        localStorage.setItem('registeredPassword', password)
        localStorage.setItem('registeredFullName', fullName)

        alert('Signup successful! Please login.')
        navigate('/')
    }

    return (
        <>
            <div className='main_sigin'>


                <div className='inputMain_sigin'>

                    <div className='image_sigin'>
                        <img src={ShopImage} alt="ShopImage" className='img_sigin' />
                    </div>

                    <div className='Separator_sigin'></div>

                    <div className='form_sigin_container'>
                        <div className='form_sigin'>
                            <h1>Create Account</h1>
                            <h5>Sign up to get started</h5>

                            <form className="form_input_sigin" onSubmit={handleSignup}>
                                <div className="input_header">
                                    <h5 className='input_heading'>Full Name</h5>
                                </div>
                                <div className="input_container">
                                    <input
                                        type="text"
                                        placeholder='Enter your full name'
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="input_header">
                                    <h5 className='input_heading'>Email Address</h5>
                                </div>
                                <div className="input_container">
                                    <input
                                        type="email"
                                        placeholder='Enter your email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="input_header">
                                    <h5 className='input_heading'>Password</h5>
                                </div>
                                <div className="input_container">
                                    <input
                                        type="password"
                                        placeholder='Enter your password'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <button type="submit" className="signupButton">Sign Up</button>
                            </form>

                            <div className="login_link">
                                <p>Already have an account? <a onClick={() => navigate("/")}>Log In</a></p>
                            </div>
                        </div>
                    </div>





                </div>
            </div>
        </>
    )
}

export default Sigin
