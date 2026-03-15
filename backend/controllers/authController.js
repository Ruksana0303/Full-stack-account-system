
import bcrypt from 'bcryptjs'
import { v4 as uuid } from 'uuid'
import { supabase } from '../config/supabaseClient.js'
import { generateToken } from '../utils/generateToken.js'

export const signup = async (req,res)=>{
  const {name,email,password} = req.body

  const hashed = await bcrypt.hash(password,10)

  const {data,error} = await supabase
    .from("users")
    .insert([{id:uuid(),name,email,password:hashed,balance:10000}])
    .select()
    .single()

  if(error) return res.status(400).json(error)

  res.json({
    token:generateToken(data),
    user:data
  })
}

export const login = async (req,res)=>{
  const {email,password} = req.body

  const {data:user,error} = await supabase
    .from("users")
    .select("*")
    .eq("email",email)
    .single()

  if(error || !user) return res.status(400).json({message:"User not found"})

  const match = await bcrypt.compare(password,user.password)
  if(!match) return res.status(400).json({message:"Invalid credentials"})

  res.json({
    token:generateToken(user),
    user
  })
}
