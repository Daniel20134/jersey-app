import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { JerseyContext } from '../../context/jerseyContext'
const LoginPopup = () => {
  const [currentState, setCurrentState] = useState("Signup")
  const { login, setLogin } = useContext(JerseyContext)
  return (
    <div className='login-popup'>
      <form className='login-popup-container' >
        <div className="login-popup-title">
          <h2>{currentState}</h2>
          <p onClick={() => setLogin(false)}>X</p>
        </div>
        <div className="login-popup-inputs">
          {currentState === "Login" ? <></> : <input type="text" placeholder='Name' required />}
          <input type="email" placeholder='Email' required />
          <input type="password" placeholder='Password' required />
        </div>
        <button>{currentState === "Signup" ? "Create Account" : "Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing , I agree to the terms of use and privacy policy</p>
        </div>
        {
          currentState === "Signup"
           ? <p onClick={() => setCurrentState("Login")}>Already have an account ? <span >Login here</span></p> 
           : <p onClick={() => setCurrentState("Signup")} >Create a New Account ? <span>Click here</span></p>
        }


      </form>
    </div>
  )
}

export default LoginPopup
