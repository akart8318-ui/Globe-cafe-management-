import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import type { Role } from "@prisma/client";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "development-only-change-this-secret-before-deploying");
export type SessionUser = {id:string; name:string; role:Role};
export async function createSession(user:SessionUser) {
  const token = await new SignJWT(user).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("12h").sign(secret);
  (await cookies()).set("globe_session",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*12});
}
export async function getSession():Promise<SessionUser|null>{
  const token=(await cookies()).get("globe_session")?.value;
  if(!token)return null;
  try{
    const {payload}=await jwtVerify(token,secret);
    if(typeof payload.id!=="string"||typeof payload.role!=="string")return null;
    const user=await prisma.user.findUnique({where:{id:payload.id},select:{id:true,name:true,role:true,active:true}});
    return user?.active?{id:user.id,name:user.name,role:user.role}:null;
  }catch{return null}
}
export async function requireRoles(...roles:Role[]){
 const user=await getSession();
 if(!user)throw new Error("UNAUTHORIZED");
 if(!roles.includes(user.role))throw new Error("FORBIDDEN");
 return user;
}
export async function destroySession(){(await cookies()).delete("globe_session")}
