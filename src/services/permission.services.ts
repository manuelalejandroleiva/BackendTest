import { PrismaClient, PermissionLevel, Permission } from "@prisma/client"
import { CheckPermissionInput, UpsertPermissionInput } from "../types/permission.types"

const prisma=new PrismaClient()
const levels:Record<PermissionLevel,number>={
    NONE:0,
    READ_ONLY:1,
    WRITE:2,
    FUll_CONTROL:3

}
 

export async function findbyUser(userId:string) {
    return prisma.permission.findMany({
        where:{
            userId
            }})
    
}

export async function upSert({userId,resource,level}:UpsertPermissionInput) {
    return prisma.permission.upsert({
        where:{ userId_resource:{userId,resource}},
        update:{level},
        create:{userId,resource,level}
    })
    
}


export async function remove(userId:string,resource:string) {
    return prisma.permission.delete({
        where:{
            userId_resource:{userId,resource}
        }
    })
    
}

export async function can({userId,resource,requiredLevel}:CheckPermissionInput) {
    const perm=await prisma.permission.findUnique({
        where:{
            userId_resource:{
                userId,resource
            }
        }
    })

    if(!perm)return false
    return levels[perm.level]>=levels[requiredLevel]
    
}
