import {PermissionLevel} from '@prisma/client'

export interface UpsertPermissionInput{
    userId:string,
    resource:string,
    level:PermissionLevel;
}
export interface CheckPermissionInput{
    userId:string,
    resource:string,
    requiredLevel:PermissionLevel;
}

export const levels:Record<PermissionLevel,number>={
    NONE:0,
    READ_ONLY:1,
    WRITE:2,
    FUll_CONTROL:3
}


export interface PermissionResponse{
    id:string;
    userId:string,
    resource:string, 
    level:PermissionLevel;
}