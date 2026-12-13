import { Request,Response } from "express";
import * as permission from '../services/permission.services'


export async function givePermission(req:Request,res:Response){
    const {userId,resource,level}=req.body
    const perm=await permission.upSert({userId,resource,level})
    return res.json(perm)
}