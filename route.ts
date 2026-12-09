import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRoles } from "@/lib/auth";
import { publish } from "@/lib/events";
const schema=z.object({status:z.enum(["ACCEPTED","PREPARING","READY","COMPLETED","CANCELLED"])});
export async function PATCH(req:Request,{params}:{params:Promise<{id:string}>}){
 try{
  const actor=await requireRoles("KITCHEN","OWNER","SUPER_ADMIN");const {id}=await params;const {status}=schema.parse(await req.json());
  const order=await prisma.order.update({where:{id},data:{status},include:{items:true}});
  await prisma.auditLog.create({data:{actorId:actor.id,action:"ORDER_STATUS_CHANGED",entity:"Order",entityId:id,metadata:{status}}});
  publish("order:updated",order);publish("order:updated",order,`order:${id}`);
  return NextResponse.json({order});
 }catch(e){const msg=(e as Error).message;return NextResponse.json({error:"Could not update order"},{status:msg==="UNAUTHORIZED"?401:msg==="FORBIDDEN"?403:400})}
}
