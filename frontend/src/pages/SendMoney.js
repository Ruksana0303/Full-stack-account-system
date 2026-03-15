
import {useState,useEffect} from 'react'
import axios from 'axios'

export default function SendMoney(){

const [users,setUsers] = useState([])
const [receiver,setReceiver] = useState("")
const [amount,setAmount] = useState("")

const token = localStorage.getItem("token")

useEffect(()=>{
 axios.get("http://localhost:5000/api/account/users",{
  headers:{Authorization:`Bearer ${token}`}
 }).then(res=>setUsers(res.data))
},[])

const send = async()=>{
 await axios.post("http://localhost:5000/api/account/transfer",
 {receiver_id:receiver,amount:Number(amount)},
 {headers:{Authorization:`Bearer ${token}`}}
 )
 alert("Transfer successful")
}

return(
<div>
<h2>Send Money</h2>

<select onChange={e=>setReceiver(e.target.value)}>
<option>Select user</option>
{users.map(u=>(
<option key={u.id} value={u.id}>{u.name}</option>
))}
</select>

<input placeholder="Amount" onChange={e=>setAmount(e.target.value)}/>

<button onClick={send}>Send</button>

</div>
)
}
