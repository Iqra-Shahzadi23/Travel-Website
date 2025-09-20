import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './SignUpStyles.css'
function SignUp() {
    return (
        <div>
     <Navbar />
      <div className='signup-form'>
         <h1>Sign Up here!</h1>
            <form >
                <input type="text" 
                placeholder='Name'
                />
                <input type="text" 
                placeholder='Email'
                />
                <input type="text" 
                placeholder='Password'
                />
                
                <button type='submit'>Sign Up</button>
            </form>

      </div>
    
      <Footer/>
        </div>
    )
}

export default SignUp
