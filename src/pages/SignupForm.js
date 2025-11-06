import React from 'react';
import "../../src/index.css"

const SignupForm = () => {
    const handleSubmit = (event) =>{
        event.prevenDefault();
    }
  return (
     <form onSubmit={handleSubmit} className='form'>
        <label htmlFor="email">Your Email</label>
        <input type="email" name="email" id="email" />
        <br />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
        <br />
        <button>Sign Up</button>
     </form>
  )
}

export default SignupForm
