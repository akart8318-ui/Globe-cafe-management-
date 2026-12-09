import { Server as SocketIOServer } from "socket.io";
import type { Server as HTTPServer } from "node:http";
let io: SocketIOServer | undefined;
export function initRealtime(server:HTTPServer){
 if(io)return io;
 io=new SocketIOServer(server,{cors:{origin:process.env.APP_ORIGIN?.split(",")||false,credentials:true},transports:["websocket","polling"]});
 io.on("connection",socket=>{
   socket.on("join-order-room",(orderId:string)=>{if(typeof orderId==="string"&&orderId.length<80)socket.join(`order:${orderId}`)});
 });
 return io;
}
export function emitEvent(event:string,payload:unknown,room?:string){
 if(!io)return;
 if(room)io.to(room).emit(event,payload); else io.emit(event,payload);
}
