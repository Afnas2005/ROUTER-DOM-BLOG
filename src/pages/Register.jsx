import { useNavigate } from "react-router-dom"

export default function Register() {

  const navigate=useNavigate()

  return (
  <>
  <h1>Register Page</h1>
<button onClick={()=> navigate('/login')}>Register</button>
  </>
  )
}
