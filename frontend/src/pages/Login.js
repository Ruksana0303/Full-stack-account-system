
import {useState,useContext} from 'react'
import axios from 'axios'
import {AuthContext} from '../context/AuthContext'

export default function Login(){

const {login} = useContext(AuthContext)

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSubmit = async e=>{
 e.preventDefault()
 const res = await axios.post("http://localhost:5000/api/auth/login",{email,password})
 login(res.data)
}

return(
<div>
<h2>Login</h2>
<form onSubmit={handleSubmit}>
<input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
<input placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)}/>
<button>Login</button>
</form>
</div>
)
}
