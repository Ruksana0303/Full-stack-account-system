
import { supabase } from '../config/supabaseClient.js'
import { v4 as uuid } from 'uuid'

export const getBalance = async (req,res)=>{
  const {data} = await supabase
  .from("users")
  .select("balance")
  .eq("id",req.user.id)
  .single()

  res.json(data)
}

export const getUsers = async(req,res)=>{
  const {data} = await supabase.from("users").select("id,name,email")
  res.json(data)
}

export const getStatement = async(req,res)=>{
  const {data} = await supabase
  .from("transactions")
  .select("*")
  .or(`sender_id.eq.${req.user.id},receiver_id.eq.${req.user.id}`)
  .order("created_at",{ascending:false})

  res.json(data)
}

export const transferMoney = async(req,res)=>{
  const {receiver_id,amount} = req.body

  const {data:sender} = await supabase
    .from("users").select("*").eq("id",req.user.id).single()

  if(sender.balance < amount)
    return res.status(400).json({message:"Insufficient balance"})

  const {data:receiver} = await supabase
    .from("users").select("*").eq("id",receiver_id).single()

  if(!receiver) return res.status(404).json({message:"Receiver not found"})

  const senderBalance = sender.balance - amount
  const receiverBalance = receiver.balance + amount

  await supabase.from("users").update({balance:senderBalance}).eq("id",sender.id)
  await supabase.from("users").update({balance:receiverBalance}).eq("id",receiver.id)

  await supabase.from("transactions").insert([
    {
      id:uuid(),
      sender_id:sender.id,
      receiver_id:receiver.id,
      amount,
      transaction_type:"debit"
    },
    {
      id:uuid(),
      sender_id:sender.id,
      receiver_id:receiver.id,
      amount,
      transaction_type:"credit"
    }
  ])

  res.json({message:"Transfer successful"})
}
