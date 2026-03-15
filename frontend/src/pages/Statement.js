
import {useEffect,useState} from 'react'
import axios from 'axios'

export default function Statement(){

const [transactions,setTransactions] = useState([])

const token = localStorage.getItem("token")

useEffect(()=>{
 axios.get("http://localhost:5000/api/account/statement",{
 headers:{Authorization:`Bearer ${token}`}
 }).then(res=>setTransactions(res.data))
},[])

return(
<div>
<h2>Account Statement</h2>

<table border="1">
<thead>
<tr>
<th>Date</th>
<th>Type</th>
<th>Amount</th>
<th>Sender</th>
<th>Receiver</th>
</tr>
</thead>

<tbody>

{transactions.map(t=>(
<tr key={t.id} style={{color:t.transaction_type==="credit"?"green":"red"}}>
<td>{new Date(t.created_at).toLocaleDateString()}</td>
<td>{t.transaction_type}</td>
<td>{t.amount}</td>
<td>{t.sender_id}</td>
<td>{t.receiver_id}</td>
</tr>
))}

</tbody>
</table>

</div>
)
}
