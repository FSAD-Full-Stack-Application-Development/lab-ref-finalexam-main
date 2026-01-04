import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Login(props) {
  const [email, setEmail] = useState('')
  
  const [password, setPassword] = useState('')
  
  const [error, setError] = useState('')
  const navigator = useNavigate()

  const handleSubmit = async() => {

  }

  return (
    <>
      <div>Login page</div>
      <p>Enter your email</p>
      <input name='email' value={email} onChange={e => setEmail(e.target.value)} />

      <p>Enter your password</p>
      <input type='password' name='password' value={password} onChange={e => setPassword(e.target.value)} />
      <br/>
      <br/>
      <button onClick={handleSubmit}> Login </button>
      <p> {error} </p>
    </>
  )
}

export default Login
