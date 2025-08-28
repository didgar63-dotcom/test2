import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
const prisma = new PrismaClient()
export default async function handler(req: NextApiRequest,res:NextApiResponse){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
  const {name,email,password} = req.body
  const hashed = await bcrypt.hash(password,10)
  try{
    const user = await prisma.user.create({data:{name,email,password:hashed}})
    res.status(201).json({id:user.id,name:user.name,email:user.email})
  }catch(e){
    res.status(400).json({error:'User already exists'})
  }
}
