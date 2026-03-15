
import {useState} from 'react'
import axios from 'axios'

export default function Signup(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSubmit = async e=>{
 e.preventDefault()
 await axios.post("http://localhost:5000/api/auth/signup",{name,email,password})
 alert("Account created")
}

return(
<div>
<h2>Signup</h2>
<form onSubmit={handleSubmit}>
<input placeholder="Name" onChange={e=>setName(e.target.value)}/>
<input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
<input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
<button>Signup</button>
</form>
</div>
)
}
