import { Request,Response,NextFunction } from "express";
import {PermissionLevel} from '@prisma/client'
import * as permissionservice from '../services/permission.services'



export function requiredPermitssion(resource:string,level:PermissionLevel){
    return async(req:Request, res:Response,next:NextFunction)=>{
        try {
            const userId=req.user?.id
            if(!userId){
                return res.status(401).json({message:'Not Authenticated'})

            }
            const allowed= await permissionservice.can({
                userId,
                resource,
                requiredLevel:level
            })
            if(!allowed){
                return  res.status(403).json({message:'Not permission allowed'})

            }
            next();
            
        } catch (error) {
            res.status(500).json({message:'Error verificando permisos'})
        }
    }
}