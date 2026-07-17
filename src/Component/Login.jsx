import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShopImage from '../assets/ShopImage.png'
import '../Styles/Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()

        const registeredEmail = localStorage.getItem('registeredEmail')
        const registeredPassword = localStorage.getItem('registeredPassword')

        // Simple validation check against localStorage
        if (email === registeredEmail && password === registeredPassword && email !== '') {

            navigate('/home')
        } else if (email === 'admin@gmail.com' && password === '1234') {
            // Keep the default admin as a fallback

            navigate('/home')
        } else {
            alert('Invalid credentials! Please try again or sign up.')
        }
    }

    return (
        <>
            <div className='main'>
                <div className='inputMain'>
                    <div className='image'>
                        <img src={ShopImage} alt="ShopImage" className='img' />
                    </div>

                    <div className='Separator'>.</div>

                    <div className='form'>
                        <h1>Welcome Back!</h1>
                        <h5>Login to Continue</h5>

                        <form className="form_input" onSubmit={handleLogin}>
                            <div className="password_header">
                                <h5 className='email_heading'>Email Address</h5>
                            </div>

                            <div className="password_input_container">
                                <input
                                    type="email"
                                    placeholder='Enter your email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="password_header">
                                <h5 className='email_heading'>Password</h5>
                            </div>

                            <div className="password_input_container">
                                <input
                                    type="password"
                                    placeholder='Enter your password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="forgot_password">
                                <a href="#">Forgot Password?</a>
                            </div>

                            <button type="submit" className="loginButton">Login</button>
                        </form>

                        <div className='or_continue'>
                            <span className="line"></span>
                            <p>or continue with</p>
                            <span className="line"></span>
                        </div>

                        <div className="social_buttons">
                            <a href="https://www.google.com" >
                                <button className='google'>
                                    <img src="https://img.icons8.com/color/24/000000/google-logo.png" alt="Google" />
                                    <span>Google</span>
                                </button>
                            </a>
                            <a href="https://www.facebook.com" >
                                <button className='google'>
                                    <img src="https://img.icons8.com/color/24/000000/facebook-new.png" alt="Facebook" />
                                    <span>Facebook</span>
                                </button>
                            </a>
                        </div>

                        <div className="signup_link">
                            <p>Don't have an account? <a onClick={() => navigate("/signin")}>Sign Up</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login