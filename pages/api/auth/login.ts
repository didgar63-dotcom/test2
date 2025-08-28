import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest,res:NextApiResponse){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
  const {email,password} = req.body
  const user = await prisma.user.findUnique({where:{email}})
  if(!user) return res.status(401).json({error:'Invalid credentials'})
  const valid = await bcrypt.compare(password,user.password)
  if(!valid) return res.status(401).json({error:'Invalid credentials'})
  const token = jwt.sign({userId:user.id},process.env.JWT_SECRET!,{expiresIn:'1d'})
  res.json({token,email:user.email,name:user.name})
}
